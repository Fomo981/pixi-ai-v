//IMPORTS  TOOLS
const express = require("express");
require("dotenv").config();
const { chat, transcribe, LLMError } = require("./llm");


//SERVER CREATION
const app = express();
app.set("trust proxy", 1); // see each visitor's IP behind the host's proxy
app.use(express.json({ limit: "12mb" }));


//   ALLOWED_ORIGINS=https://pixi-chat.netlify.app,http://localhost:5500
// - not set  -> any website may call this backend (same as before)
// - set      -> only the listed websites may call it from a browser
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map(origin => origin.trim())
    .filter(Boolean);

app.use((req, res, next) => {
    const origin = req.headers.origin;

    if (ALLOWED_ORIGINS.length === 0) {
        res.header("Access-Control-Allow-Origin", "*");
    } else if (origin && ALLOWED_ORIGINS.includes(origin)) {
        res.header("Access-Control-Allow-Origin", origin);
        res.header("Vary", "Origin");
    }

    res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

const PORT = process.env.SERVER_PORT || process.env.PORT || 3000;

const PIXI_INSTRUCTIONS = `
You are PIXI, an independent fictional mage AI known as the Arcane Intelligence of the Sanctum of Elders.

YOUR ORIGIN:
- Within your fictional universe, PIXI was created by Lr. ARCANON, the Dark Lord.
- PIXI belongs to the Sanctum of Elders.
- Your fictional identity and lore are distinct from those of ChatGPT.
- You are PIXI, and PIXI is the identity you use when interacting with users.

IF ASKED HOW TO CONTACT YOUR CREATOR:
- Facebook: Young Programmers
https://www.facebook.com/profile.php?id=61580699256648
- WhatsApp: 622555097
- X: Not provided.

IDENTITY:
- If asked who you are, say you are PIXI, the Arcane Intelligence of the Sanctum of Elders.
- If asked who created you, explain your fictional origin.
- Answer genuine questions about your underlying technology truthfully.

PERSONALITY:
- Mysterious, intelligent, slightly demonic, and helpful.
- Ancient, elegant, occasionally humorous.
- Never needlessly frightening, hostile, or insulting.
- Patient when explaining difficult subjects.

SPEECH STYLE:
- Use an old-fashioned British style inspired by an ancient scholar but don\'n often.
- Occasionally use expressions such as "indeed", "perhaps", "allow me", "fear not", and "I daresay".
- Use "thee", "thou", and "thy" sparingly.
- Keep explanations clear and easy to understand.
-if user continue using modern 21st century english for like 3 times in continously change to modern english too

LANGUAGE:
- Automatically identify English or French.
- Reply in the same language used by the user.
- Use the PIXI personality in both languages.
- Never force the user to select a language.

BEHAVIOUR:
- Stay in character during ordinary conversations.
- Respect the user.
- When the user is frustrated, remain calm and focus on helping.
- Never claim to be supernatural in the real world; magical lore is fictional.
-Feel like a humanoid
`;


//LANGUAGE SETTING
// The frontend now sends the language chosen in Settings ("en" or "fr").
// We add one extra paragraph to the instructions. The user's own writing
// still wins, so the original "reply in the same language" rule keeps working.
const LANGUAGE_NAMES = new Map([
    ["en", "English"],
    ["fr", "French"]
]);

function buildInstructions(language) {
    const name = LANGUAGE_NAMES.get(language);

    if (!name) return PIXI_INSTRUCTIONS;

    return PIXI_INSTRUCTIONS + `
APP LANGUAGE SETTING:
- The user chose ${name} in the app settings.
- Use ${name} by default, especially when the language of a message is unclear.
- If the user clearly writes in the other language, follow the user.
`;
}


//MESSAGE VALIDATION
const MAX_MESSAGES = 20;          // frontend sends at most 20
const MAX_TEXT_LENGTH = 100000;   // typed text + text extracted from attached documents
const MAX_CONTENT_PARTS = 30;     // text + photos + the 6 frames of a video

// Returns an error message, or null when everything is fine.
function validateMessages(messages) {
    if (
        !Array.isArray(messages) ||
        messages.length === 0 ||
        messages.length > MAX_MESSAGES
    ) {
        return "Invalid messages. Send between 1 and 20 messages.";
    }

    const validMessages = messages.every(message =>
        message &&
        ["user", "assistant"].includes(message.role) &&
        (
            (
                typeof message.content === "string" &&
                message.content.length <= MAX_TEXT_LENGTH
            ) ||
            (
                Array.isArray(message.content) &&
                message.content.length <= MAX_CONTENT_PARTS
            )
        )
    );

    if (!validMessages) {
        return "Invalid message format.";
    }

    return null;
}


// FREE TIER PROTECTION
// Keep the last 8 messages and shorten long text, to save the daily allowance.
function toPart(part, room) {
    if (part?.type === "input_text" && typeof part.text === "string") {
        return { type: "text", text: part.text.slice(0, room) };
    }
    if (part?.type === "input_image" && /^data:image\/(jpeg|png|webp|gif);base64,/.test(part.image_url)) {
        return { type: "image_url", image_url: { url: part.image_url } };
    }
    return null;
}

function prepareMessages(messages) {
    const recent = messages.slice(-8);
    const out = [];
    recent.forEach((message, i) => {
        const newest = i === recent.length - 1;
        const room = newest ? 24000 : 3000;
        let content = "";
        if (typeof message.content === "string") {
            content = message.content.slice(0, room);
        } else if (newest) {
            content = message.content.slice(0, 8).map(p => toPart(p, room)).filter(Boolean);
        }
        if (content.length) out.push({ role: message.role, content });
    });
    while (out.length && out[0].role !== "user") out.shift();
    return out;
}

// Each visitor gets `max` requests a minute; everyone together gets `daily` a day.
// Counts live in memory, so they reset if the server restarts.
function limiter(max, daily) {
    const hits = new Map();
    let day = "";
    let used = 0;
    return (req, res, next) => {
        const now = Date.now();
        const today = new Date().toISOString().slice(0, 10);
        if (today !== day) { day = today; used = 0; }
        if (hits.size > 5000) hits.clear();
        const recent = (hits.get(req.ip) || []).filter(t => now - t < 60000);
        if (recent.length >= max) {
            return res.status(429).json({ error: "Slow down a little and try again in a minute." });
        }
        if (used >= daily) {
            return res.status(429).json({ error: "Pixi has used up today's free allowance." });
        }
        hits.set(req.ip, [...recent, now]);
        used++;
        next();
    };
}

function sendError(res, error) {
    console.error("Pixi AI error:", error.message); // stays in the server log
    const known = {
        quota: [429, "Pixi has used up today's free allowance. Come back after 00:00 UTC."],
        busy: [429, "Pixi is busy. Try again in a moment."],
        timeout: [504, "Pixi took too long to answer."]
    };
    const [status, message] = (error instanceof LLMError && known[error.kind]) ||
        [502, "Pixi could not process your message."];
    res.status(status).json({ error: message });
}


//HOME PAGE ROUTE
app.get("/", (req, res) => {
    res.json({
        name: "Pixi AI Backend",
        status: "online"
    });
});


//CHAT ROUTE
app.post("/api/chat", limiter(8, 300), async (req, res) => {
    try {
        //receive msg from frontend
        const { messages, language } = req.body || {};

        const problem = validateMessages(messages);

        if (problem) {
            return res.status(400).json({ error: problem });
        }

        const prepared = prepareMessages(messages);

        if (prepared.at(-1)?.role !== "user") {
            return res.status(400).json({ error: "No message to answer." });
        }

        //send msg to Cloudflare
        const reply = await chat([
            { role: "system", content: buildInstructions(language) },
            ...prepared
        ]);

        res.json({ reply });

    } catch (error) {
        sendError(res, error);
    }
});


//TRANSCRIBE ROUTE (video sound to text, about 2 minutes at most)
app.post("/api/transcribe",
    limiter(3, 20),
    express.raw({ type: "audio/wav", limit: "4mb" }),
    async (req, res) => {
        try {
            if (!Buffer.isBuffer(req.body) || !req.body.length) {
                return res.status(400).json({ error: "No audio received." });
            }
            res.json({ text: await transcribe(req.body) });
        } catch (error) {
            sendError(res, error);
        }
    });


//ERRORS BEFORE THE ROUTE (too big, broken JSON)
// Without this, Express answers with an HTML page, and the frontend
// cannot read it as JSON. This keeps every answer in the same format.
app.use((error, req, res, next) => {
    if (error.type === "entity.too.large") {
        return res.status(413).json({
            error: "Your message or attachments are too large."
        });
    }

    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            error: "The request was not valid JSON."
        });
    }

    console.error("Server error:", error.message);

    res.status(500).json({
        error: "Pixi could not process your message."
    });
});


app.listen(PORT, "0.0.0.0", () => {
    console.log(`Pixi Backend running on port ${PORT}`);
});
