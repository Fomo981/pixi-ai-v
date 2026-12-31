// Talks to Cloudflare Workers AI. Needs Node 18+ (built-in fetch).
const MODEL = process.env.CF_MODEL || '@cf/google/gemma-4-26b-a4b-it';

class LLMError extends Error {
  constructor(kind, detail = '') {
    super(`${kind}: ${detail.slice(0, 300)}`);
    this.kind = kind; // 'config' | 'quota' | 'busy' | 'timeout' | 'upstream'
  }
}

async function chat(messages) {
  const { CF_ACCOUNT_ID, CF_API_TOKEN } = process.env;
  if (!CF_ACCOUNT_ID || !CF_API_TOKEN) throw new LLMError('config', 'Missing Cloudflare variables in .env');

  let res, body;
  try {
    res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/v1/chat/completions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${CF_API_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: MODEL,
        messages,
        max_tokens: 800,
        temperature: 0.6,
        chat_template_kwargs: { enable_thinking: false }, // saves free allocation
      }),
      signal: AbortSignal.timeout(30000),
    });
    body = await res.text();
  } catch (e) {
    throw new LLMError(e.name === 'TimeoutError' ? 'timeout' : 'upstream', e.message);
  }

  if (!res.ok) {
    if (/3036|daily free allocation/i.test(body)) throw new LLMError('quota', body);
    if (res.status === 429) throw new LLMError('busy', body);
    throw new LLMError('upstream', `${res.status} ${body}`);
  }

  let reply;
  try {
    reply = JSON.parse(body).choices[0].message.content;
  } catch {
    throw new LLMError('upstream', 'Unreadable response');
  }
  if (!reply) throw new LLMError('upstream', 'Empty response');
  return reply.trim();
}

// Speech to text with Whisper on the same free allowance.
async function transcribe(audio) {
  const { CF_ACCOUNT_ID, CF_API_TOKEN } = process.env;
  if (!CF_ACCOUNT_ID || !CF_API_TOKEN) throw new LLMError('config', 'Missing Cloudflare variables in .env');
  const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/ai/run/@cf/openai/whisper-large-v3-turbo`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${CF_API_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ audio: audio.toString('base64') }),
    signal: AbortSignal.timeout(60000),
  });
  if (!res.ok) throw new LLMError('upstream', `${res.status} ${await res.text()}`);
  return (await res.json()).result?.text?.trim() || '';
}

module.exports = { chat, transcribe, LLMError };
