/* ======================================================
   PIXI AI — COMPLETE FRONTEND JAVASCRIPT
====================================================== */

// ======================================================
// 0. SETTINGS DATA AND TRANSLATIONS
// Defined first because every other section can call t().
// ======================================================
const API_URL = 'https://3pgy5p8ne3.apps.bot-hosting.cloud';

const SETTINGS_KEY = 'pixiSettings';

const DEFAULT_SETTINGS = {
    language: 'en',
    theme: 'light',
    bubble: 'glass',
    accent: 'blue',
    textSize: 'medium',
    enterSends: true,
    autoRead: false,
    speed: '0.8',
    motion: true
};

// Locale used by speech recognition and speech synthesis.
const LOCALES = {
    en: 'en-US',
    fr: 'fr-FR'
};

const TRANSLATIONS = {
    en: {
        newChat: 'New Chat',
        tabChat: "Chat",
        tabIdeas: "Ideas",
        tabTasks: "Tasks",
        newTask: "New task",
        add: "Add",
        copy: "Copy",
        copied: "Copied",
        readAloud: "Read aloud",
        retry: "Try again",
        edit: "Edit",
        stop: "Stop",
        chatSection: "Chat",
        textSize: "Text size",
        small: "Small",
        medium: "Medium",
        large: "Large",
        enterSends: "Enter key sends",
        autoRead: "Read replies aloud",
        speed: "Voice speed",
        slow: "Slow",
        normal: "Normal",
        fast: "Fast",
        motion: "Animations",
        data: "Your data",
        exportChats: "Export chats",
        clearChats: "Delete all chats",
        clearConfirm: "Delete all chats on this device? This cannot be undone.",
        about: "Pixi AI, created by Lr Arcanon",
        moodReady: 'Ready when you are',
        moodThinking: 'Thinking it through…',
        moodListening: 'Listening…',
        downloadPixi: 'Download Pixi',
        chats: 'Chats',
        settings: 'Settings',
        profile: 'Profile',

        suggestionsTitle: 'What shall we unravel today?',
        suggestionsSub: 'Type a message to begin',

        chip1: 'Help me with my assignment',
        chip1Prompt: 'Help me with my assignment',
        chip2: 'I want to build a project',
        chip2Prompt: 'I want to build a project',
        chip3: 'Explain a topic simply',
        chip3Prompt: 'Explain a topic to me in simple terms',
        chip4: 'Write or fix my code',
        chip4Prompt: 'Help me write and fix my code',
        chip5: 'Give me project ideas',
        chip5Prompt: 'Give me some project ideas',
        chip6: 'Write an essay or letter',
        chip6Prompt: 'Help me write an essay or a letter',

        images: 'Images',
        videos: 'Videos',
        removeBg: 'Remove background',
        documents: 'Documents',
        placeholder: 'Summon Pixi',

        memoryTitle: '⚠️ Conversation Full',
        memoryText: 'This conversation has reached its 100-message limit. Please start a new conversation to continue.',
        understood: 'Understood',

        typing: 'PIXI is typing...',
        errorResponse: 'Sorry, something went wrong while getting a response.',
        errorAttachment: 'Sorry, Pixi could not process the selected attachment.',
        speechUnsupported: 'Speech recognition is not supported.',
        installHint: 'To install Pixi AI, open your browser menu and select "Install app" or "Add to Home screen".',

        settingsTitle: 'Settings',
        close: 'Close',
        language: 'Language',
        darkMode: 'Dark mode',
        lightMode: 'Light mode',
        bubbleStyle: 'Bubble style',
        bubbleColor: 'Your bubble color',
        bubbleGlass: 'Soft',
        bubbleSolid: 'Solid',
        bubbleSquare: 'Square',
        bubbleMinimal: 'Minimal',
        previewUser: 'Hi Pixi!',
        previewAi: 'Hello! This is how the bubbles look.'
    },

    fr: {
        newChat: 'Nouvelle discussion',
        tabChat: "Discussion",
        tabIdeas: "Idées",
        tabTasks: "Tâches",
        newTask: "Nouvelle tâche",
        add: "Ajouter",
        copy: "Copier",
        copied: "Copié",
        readAloud: "Lire à voix haute",
        retry: "Réessayer",
        edit: "Modifier",
        stop: "Arrêter",
        chatSection: "Discussion",
        textSize: "Taille du texte",
        small: "Petit",
        medium: "Moyen",
        large: "Grand",
        enterSends: "Entrée envoie le message",
        autoRead: "Lire les réponses à voix haute",
        speed: "Vitesse de la voix",
        slow: "Lente",
        normal: "Normale",
        fast: "Rapide",
        motion: "Animations",
        data: "Vos données",
        exportChats: "Exporter les discussions",
        clearChats: "Supprimer toutes les discussions",
        clearConfirm: "Supprimer toutes les discussions sur cet appareil ? Action irréversible.",
        about: "Pixi AI, créé par Lr Arcanon",
        moodReady: 'Prêt quand vous voulez',
        moodThinking: 'Je réfléchis…',
        moodListening: 'J’écoute…',
        downloadPixi: 'Télécharger Pixi',
        chats: 'Discussions',
        settings: 'Paramètres',
        profile: 'Profil',

        suggestionsTitle: "Qu'allons-nous démêler aujourd'hui ?",
        suggestionsSub: 'Écrivez un message pour commencer',

        chip1: 'Aide-moi avec mon devoir',
        chip1Prompt: 'Aide-moi avec mon devoir',
        chip2: 'Je veux créer un projet',
        chip2Prompt: 'Je veux créer un projet',
        chip3: 'Explique-moi un sujet simplement',
        chip3Prompt: 'Explique-moi un sujet en termes simples',
        chip4: 'Écrire ou corriger mon code',
        chip4Prompt: 'Aide-moi à écrire et corriger mon code',
        chip5: 'Donne-moi des idées de projets',
        chip5Prompt: 'Donne-moi quelques idées de projets',
        chip6: 'Rédiger un essai ou une lettre',
        chip6Prompt: 'Aide-moi à rédiger un essai ou une lettre',

        images: 'Images',
        videos: 'Vidéos',
        removeBg: 'Supprimer l’arrière-plan',
        documents: 'Documents',
        placeholder: 'Invoquer Pixi ...',

        memoryTitle: '⚠️ Conversation pleine',
        memoryText: 'Cette conversation a atteint la limite de 100 messages. Veuillez commencer une nouvelle conversation pour continuer.',
        understood: 'Compris',

        typing: "PIXI est en train d'écrire...",
        errorResponse: "Désolé, une erreur s'est produite pendant la réponse.",
        errorAttachment: "Désolé, Pixi n'a pas pu traiter la pièce jointe sélectionnée.",
        speechUnsupported: "La reconnaissance vocale n'est pas prise en charge.",
        installHint: "Pour installer Pixi AI, ouvrez le menu de votre navigateur et choisissez « Installer l'application » ou « Ajouter à l'écran d'accueil ».",

        settingsTitle: 'Paramètres',
        close: 'Fermer',
        language: 'Langue',
        darkMode: 'Mode sombre',
        lightMode: 'Mode clair',
        bubbleStyle: 'Style des bulles',
        bubbleColor: 'Couleur de vos bulles',
        bubbleGlass: 'Doux',
        bubbleSolid: 'Plein',
        bubbleSquare: 'Carré',
        bubbleMinimal: 'Minimal',
        previewUser: 'Salut Pixi !',
        previewAi: 'Bonjour ! Voici à quoi ressemblent les bulles.'
    }
};

function loadSettings() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(SETTINGS_KEY) || '{}'
        );

        return { ...DEFAULT_SETTINGS, ...saved };

    } catch (error) {
        console.error('Could not load settings:', error);
        return { ...DEFAULT_SETTINGS };
    }
}

function saveSettings() {
    try {
        localStorage.setItem(
            SETTINGS_KEY,
            JSON.stringify(settings)
        );
    } catch (error) {
        console.error('Could not save settings:', error);
    }
}

const settings = loadSettings();

// t('typing') -> the text in the chosen language.
// Falls back to English, then to the key itself.
function t(key) {
    const dictionary =
        TRANSLATIONS[settings.language] || TRANSLATIONS.en;

    return dictionary[key] ?? TRANSLATIONS.en[key] ?? key;
}

// ======================================================
// 1. PIXI VOCAL ENGINE
// ======================================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let speechEngine = null;

if (SpeechRecognition) {
    speechEngine = new SpeechRecognition();
}

let isListening = false;
let detectedLanguage = "en-US";

const vocalBtn = document.getElementById('vocal-chat');
const msgInput = document.getElementById('msgInput');
const sendBtn = document.getElementById('send-btn');

// ======================================================
// 2. PIXI VOICE RESPONSE ENGINE
// ======================================================

const voiceEngine = window.speechSynthesis;

function pixiSpeak(text) {
    if (!voiceEngine || !window.SpeechSynthesisUtterance) return;

    voiceEngine.cancel();

    const clean = String(text || '')
    .replace(/```[\s\S]*?```/g, ' ')          // skip code blocks
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')  // keep link text only
    .replace(/[*_#`>]/g, '');                 // remove symbols
    
    const speech = new SpeechSynthesisUtterance(clean);

    const voices = voiceEngine.getVoices();

    speech.lang = detectedLanguage;

    let selectedVoice = null;

    if (detectedLanguage === "fr-FR") {
        selectedVoice = voices.find(voice =>
            /^fr[-_]FR/i.test(voice.lang)
        );
    } else {
        selectedVoice = voices.find(voice =>
            /^en[-_]GB/i.test(voice.lang)
        );
    }

    if (selectedVoice) speech.voice = selectedVoice;

    speech.pitch = 0.75;
    speech.rate = Number(settings.speed) || 0.8;

    voiceEngine.speak(speech);
}

// ======================================================
// 3. VOCAL LANGUAGE DETECTION
// ======================================================


if (speechEngine) {
    speechEngine.lang = "en-US";
    speechEngine.continuous = false;
    speechEngine.interimResults = false;
}

// ======================================================
// 4. VOCAL BUTTON
// ======================================================

if (vocalBtn) {
    vocalBtn.addEventListener("click", () => {
        if (!speechEngine) {
            alert(t('speechUnsupported'));
            return;
        }

        if (isListening) {
            speechEngine.stop();
            return;
        }
        
voiceEngine?.cancel(); 
        
        try {
            isListening = true;
            vocalBtn.classList.add("recording");
            speechEngine.start();
        } catch (error) {
            isListening = false;
            vocalBtn.classList.remove("recording");
            console.error("Pixi vocal error:", error);
        }
    });
}

// ======================================================
// 5. SPEECH RECOGNITION EVENTS
// ======================================================

if (speechEngine) {
    speechEngine.onresult = event => {
        const transcript =
            event.results?.[0]?.[0]?.transcript?.trim();

        if (!transcript || !msgInput || !sendBtn) return;

        detectedLanguage = LOCALES[settings.language] || 'en-US';

        msgInput.value = transcript;
        sendMessage(true);
    };

    speechEngine.onend = () => {
        isListening = false;
        vocalBtn?.classList.remove("recording");
    };

    speechEngine.onerror = event => {
        isListening = false;
        vocalBtn?.classList.remove("recording");

        console.error("Speech recognition error:", event.error);
    };
}

// ======================================================
// 6. PIXI INSTALL FUNCTION
// ======================================================

let deferredPrompt = null;

const downloadBtn =
    document.getElementById('download-btn');

let isPixiInstalled =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

if (isPixiInstalled && downloadBtn) {
    downloadBtn.style.display = 'none';
}

window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
});

window.addEventListener('appinstalled', () => {
    isPixiInstalled = true;

    if (downloadBtn) downloadBtn.style.display = 'none';

    console.log('Pixi AI has been installed successfully!');
});

if (downloadBtn) {
    downloadBtn.addEventListener('click', async () => {
        if (!deferredPrompt) {
            alert(
                t('installHint')
            );
            return;
        }

        await deferredPrompt.prompt();

        const { outcome } = await deferredPrompt.userChoice;

        console.log('Pixi installation:', outcome);

        deferredPrompt = null;
    });
}

// ======================================================
// 7. MAIN DOM ELEMENTS
// ======================================================

const container = document.querySelector('.messages');
const memoryModal = document.getElementById('memoryModal');
const closeModal = document.getElementById('close-modal');
const newChatBtn = document.querySelector('.new-chat-btn');
const chatHistory = document.querySelector('.chat-history');
const sideBtn = document.querySelector('.side-button');
const sideBar = document.querySelector('.side-bar');
const header = document.querySelector('.header-chat');
const attachBtn = document.getElementById('attach-btn');
const attachmentMenu = document.getElementById('attachmentMenu');
const statusElement = document.getElementById('status');

// ======================================================
// 8. ATTACHMENT ELEMENTS AND MENU
// ======================================================

const imageOption = document.getElementById('imageOption');
const videoOption = document.getElementById('videoOption');
const documentOption = document.getElementById('documentOption');

const imgInput = document.getElementById('imgInput');
const videoInput = document.getElementById('videoInput');
const docInput = document.getElementById('docInput');

const attachmentPreview =
    document.getElementById('attachment-preview');

let selectedAttachments = [];

if (attachBtn && attachmentMenu) {
    attachBtn.addEventListener('click', () => {
        const open = attachmentMenu.style.display === 'flex';
        attachmentMenu.style.display = open ? 'none' : 'flex';
    });
}

if (imageOption && imgInput) {
    imageOption.addEventListener('click', () => {
        if (attachmentMenu) attachmentMenu.style.display = 'none';
        imgInput.click();
    });
}

if (videoOption && videoInput) {
    videoOption.addEventListener('click', () => {
        if (attachmentMenu) attachmentMenu.style.display = 'none';
        videoInput.click();
    });
}

if (documentOption && docInput) {
    documentOption.addEventListener('click', () => {
        if (attachmentMenu) attachmentMenu.style.display = 'none';
        docInput.click();
    });
}

// ======================================================
// 9. ATTACHMENT PREVIEW ENGINE
// ======================================================

function renderAttachmentPreviews() {
    if (!attachmentPreview) return;

    attachmentPreview.innerHTML = '';

    attachmentPreview.hidden =
        selectedAttachments.length === 0;

    selectedAttachments.forEach((file, index) => {
        const item = document.createElement('div');

        item.className = 'attachment-preview-item';

        

        if (file.type.startsWith('image/')) {
            if (!file.previewURL) {
                file.previewURL = URL.createObjectURL(file);
            }

            const image = document.createElement('img');

            image.src = file.previewURL;
            image.alt = file.name || 'Attached image';

            

            item.appendChild(image);

        } else if (file.type.startsWith('video/')) {
            if (!file.previewURL) {
                file.previewURL = URL.createObjectURL(file);
            }

            const video = document.createElement('video');

            video.src = file.previewURL;
            video.muted = false;
            video.playsInline = true;
            video.preload = 'metadata';

            video.style.cssText = 'width:100%;height:100%;object-fit:cover';

            item.appendChild(video);

        } else {
            const documentBox = document.createElement('div');

            documentBox.textContent = '📄 ' + (file.name || 'Document');
            documentBox.style.padding = '12px';
            documentBox.style.maxWidth = '120px';
            documentBox.style.overflow = 'hidden';
            documentBox.style.textOverflow = 'ellipsis';

            item.appendChild(documentBox);
        }

        const removeButton = document.createElement('button');

        removeButton.type = 'button';
        removeButton.textContent = '×';

        removeButton.className = 'attachment-remove';
        removeButton.setAttribute('aria-label', 'Remove');

        removeButton.addEventListener('click', () => {
            if (file.previewURL) {
                URL.revokeObjectURL(file.previewURL);
                file.previewURL = null;
            }

            selectedAttachments.splice(index, 1);
            renderAttachmentPreviews();
        });

        item.appendChild(removeButton);
        attachmentPreview.appendChild(item);
    });
}

function handleAttachmentSelection(event) {
    const files = Array.from(event.target.files || []);

    files.forEach(file => {
        if (
            file.type.startsWith('image/') ||
            file.type.startsWith('video/')
        ) {
            file.previewURL = URL.createObjectURL(file);
        }

        selectedAttachments.push(file);
    });

    renderAttachmentPreviews();
    event.target.value = '';
}

[imgInput, videoInput, docInput].forEach(input => {
    if (input) {
        input.addEventListener('change', handleAttachmentSelection);
    }
});

// ======================================================
// 10. IMAGE DATABASE
// ======================================================

function makeId() {
    return window.crypto?.randomUUID?.() ||
        Date.now().toString(36) + Math.random().toString(36).slice(2);
}

const PIXI_DB_NAME = 'PixiImageStorage';
const PIXI_DB_VERSION = 1;
const PIXI_IMAGE_STORE = 'images';

function openPixiDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(
            PIXI_DB_NAME,
            PIXI_DB_VERSION
        );

        request.onupgradeneeded = event => {
            const db = event.target.result;

            if (!db.objectStoreNames.contains(PIXI_IMAGE_STORE)) {
                db.createObjectStore(
                    PIXI_IMAGE_STORE,
                    { keyPath: 'id' }
                );
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}

async function savePixiImage(file) {
    const db = await openPixiDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            PIXI_IMAGE_STORE,
            'readwrite'
        );

        const id = makeId();

        transaction.objectStore(PIXI_IMAGE_STORE).put({
            id,
            blob: file,
            name: file.name,
            type: file.type,
            lastModified: file.lastModified
        });

        transaction.oncomplete = () => {
            db.close();
            resolve(id);
        };

        transaction.onerror = () => {
            db.close();
            reject(transaction.error);
        };

        transaction.onabort = () => {
            db.close();
            reject(transaction.error);
        };
    });
}

async function getPixiImage(id) {
    const db = await openPixiDB();

    return new Promise((resolve, reject) => {
        const transaction = db.transaction(
            PIXI_IMAGE_STORE,
            'readonly'
        );

        const request =
            transaction.objectStore(PIXI_IMAGE_STORE).get(id);

        request.onsuccess = () => {
            const result = request.result || null;
            db.close();
            resolve(result);
        };

        request.onerror = () => {
            db.close();
            reject(request.error);
        };
    });
}

async function imageToDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);

        reader.readAsDataURL(file);
    });
}

// ======================================================
// 11. CONVERSATION STORAGE
// ======================================================

const STORAGE_KEY = 'pixiConversations';
const MAX_CONTEXT_MESSAGES = 20;
const MAX_MESSAGES = 100;

let conversations = [];
let currentConversation = null;
let currentConversationId = null;
let isSending = false;

function loadSavedConversations() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);

        conversations = saved ? JSON.parse(saved) : [];

        if (!Array.isArray(conversations)) {
            conversations = [];
        }
        conversations = conversations.filter(
            item => item && Array.isArray(item.messages)
        );

    } catch (error) {
        console.error('Could not load conversations:', error);
        conversations = [];
    }
}

function saveConversation() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(conversations)
        );
    } catch (error) {
        console.error('Could not save conversations:', error);
    }
}

// ======================================================
// 12. SUGGESTION CHIPS
// ======================================================

const suggestionContainer =
    document.getElementById('suggestions');

function resizeInput() {
    if (!msgInput) return;
    const base = document.activeElement === msgInput ? 72 : 44;
    msgInput.style.transition = 'none';
    const previous = msgInput.offsetHeight;
    msgInput.style.height = '0px';
    const full = msgInput.scrollHeight;
    msgInput.style.height = previous + 'px';
    msgInput.offsetHeight;
    msgInput.style.transition = '';
    msgInput.style.height = Math.min(Math.max(full, base), 160) + 'px';
    msgInput.style.overflowY = full > 160 ? 'auto' : 'hidden';
}

msgInput?.addEventListener('focus', resizeInput);
msgInput?.addEventListener('blur', resizeInput);
window.addEventListener('resize', resizeInput);

var greetingFor;
var greetingIndex = 0;

// A new greeting for each new chat; it stays put while you type.
function showGreeting() {
    const lines = {
        en: ['What shall we unravel today?', 'Hello! What is on your mind?',
             'Good to see you. Where shall we start?', 'Ready to learn something new?',
             'What are we building today?', 'Ask me anything.',
             'Got a tricky question? Let us crack it.', 'Your next great idea starts here.',
             'How can I help you today?', 'Let us make something brilliant.',
             'Stuck on something? I am here.', 'What are you curious about?'],
        fr: ['Qu’allons-nous démêler aujourd’hui ?', 'Bonjour ! Qu’avez-vous en tête ?',
             'Ravi de vous voir. Par où commencer ?', 'Prêt à apprendre quelque chose ?',
             'Que construisons-nous aujourd’hui ?', 'Demandez-moi ce que vous voulez.',
             'Une question difficile ? Résolvons-la.', 'Votre prochaine grande idée commence ici.',
             'Comment puis-je vous aider ?', 'Créons quelque chose de brillant.',
             'Bloqué quelque part ? Je suis là.', 'Qu’est-ce qui vous intrigue ?']
    };
    const title = document.getElementById('suggestions-title');
    if (!title) return;
    const list = lines[settings.language] || lines.en;
    const chat = currentConversationId || 'none';
    if (chat !== greetingFor) {
        greetingFor = chat;
        // Skip ahead by 1 or more, so the same line never repeats twice in a row.
        greetingIndex = (greetingIndex + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
    }
    title.textContent = list[greetingIndex];
}

function updateSuggestions() {
    showGreeting();
    resizeInput();
    if (!suggestionContainer) return;

    const hasMessages = Boolean(
        currentConversation &&
        Array.isArray(currentConversation.messages) &&
        currentConversation.messages.length > 0
    );

    const hasTypedText = Boolean(
        msgInput && msgInput.value.trim()
    );

    suggestionContainer.classList.toggle(
        'hidden',
        hasMessages || hasTypedText
    );
}

if (msgInput) {
    msgInput.addEventListener('input', updateSuggestions);
}

// ======================================================
// 13. CREATE CONVERSATION
// ======================================================

function createConversation(preserveAttachments = false) {
    if (!preserveAttachments) {
        selectedAttachments.forEach(file => {
            if (file.previewURL) {
                URL.revokeObjectURL(file.previewURL);
                file.previewURL = null;
            }
        });

        selectedAttachments = [];
        renderAttachmentPreviews();
    }

    const conversation = {
        id: makeId(),
        title: 'New Chat',
        messages: [],
        createdAt: Date.now()
    };

    currentConversation = conversation;

    conversations.unshift(conversation);

    currentConversationId = conversation.id;

    clearMessages();

    if (msgInput) {
        msgInput.value = '';
    }

    updateSuggestions();
    saveConversation();
    renderChatHistory();

    return conversation;
}

function getConversationTitle(messages) {
    const firstUserMessage = messages.find(
        message => message.role === 'user'
    );

    if (!firstUserMessage) return 'New Chat';

    const title = String(firstUserMessage.content || '')
        .replace(/\s+/g, ' ')
        .trim();

    return title.length > 30
        ? title.slice(0, 30) + '...'
        : title || 'New Chat';
}

// ======================================================
// 13B. SAFE LINKS IN AI REPLIES
// DOMPurify runs this after cleaning each element: every link
// opens in a new tab and cannot access the Pixi page.
// ======================================================

if (typeof DOMPurify !== 'undefined') {
    DOMPurify.addHook('afterSanitizeAttributes', node => {
        if (node.tagName === 'A') {
            node.setAttribute('target', '_blank');
            node.setAttribute('rel', 'noopener noreferrer');
        }
    });
}

// ======================================================
// 14. MESSAGE DISPLAY
// ======================================================

function displayMessage(role, content, attachments = []) {
    if (!container) return;

    const message = document.createElement('div');

    message.classList.add(
        role === 'user' ? 'msgClazz' : 'aiClazz'
    );

    const text = document.createElement('div');
    text.classList.add('message-text');

    if (
        role === 'assistant' &&
        typeof marked !== 'undefined' &&
        typeof DOMPurify !== 'undefined'
    ) {
        // marked turns markdown into HTML, DOMPurify strips anything dangerous.
        text.innerHTML = DOMPurify.sanitize(
            marked.parse(String(content || ''))
        );
    } else {
        text.textContent = String(content || '');
    }

    message.appendChild(text);

    attachments.forEach(attachment => {
        const url = typeof attachment === 'string'
            ? attachment
            : attachment.url;

        const type = typeof attachment === 'string'
            ? 'image'
            : attachment.type;

        if (!url) return;

        if (type === 'image') {
            const image = document.createElement('img');

            image.src = url;
            image.alt = 'Attached image';
            image.classList.add('message-image');

            message.appendChild(image);

        } else if (type === 'video') {
            const video = document.createElement('video');

            video.src = url;
            video.controls = true;
            video.playsInline = true;
            video.preload = 'metadata';
            video.classList.add('message-video');

            message.appendChild(video);

        } else if (type === 'document') {
            const documentBox = document.createElement('div');

            documentBox.classList.add('message-document');
            documentBox.textContent =
                '📄 ' + (attachment.name || 'Document attached');

            message.appendChild(documentBox);
        }
    });

    container.appendChild(message);
    if (role === 'assistant') enhanceCode(text);
    container.scrollTop = container.scrollHeight;
    return message;
}

function clearMessages() {
    if (!container) return;
    container.querySelectorAll('img[src^="blob:"], video[src^="blob:"]')
        .forEach(media => URL.revokeObjectURL(media.src));
    container.innerHTML = '';
}

// ======================================================
// 15. RESTORE MESSAGE ATTACHMENTS
// ======================================================

async function restoreMessageAttachments(message) {
    const attachments = [];

    const savedAttachments = Array.isArray(message.attachments)
        ? message.attachments
        : [];

    const recordsToRestore = savedAttachments.length
        ? savedAttachments
        : (message.imageIds || []).map(id => ({
            id,
            type: 'image'
        }));

    for (const attachment of recordsToRestore) {
        try {
            const record = await getPixiImage(attachment.id);

            if (record && record.blob) {
                attachments.push({
                    type: attachment.type || record.type || 'image',
                    name: record.name || 'Document',
                    url: URL.createObjectURL(record.blob)
                });
            }

        } catch (error) {
            console.error('Could not restore attachment:', error);
        }
    }

    return attachments;
}

// ======================================================
// 16. OPEN CONVERSATION
// ======================================================

async function openConversation(id) {
    editing = null;
    const conversation = conversations.find(
        item => item.id === id
    );

    if (!conversation) return;

    currentConversation = conversation;
    currentConversationId = conversation.id;

    clearMessages();
    if (msgInput) msgInput.value = '';

    selectedAttachments.forEach(file => {
        if (file.previewURL) {
            URL.revokeObjectURL(file.previewURL);
            file.previewURL = null;
        }
    });

    selectedAttachments = [];
    renderAttachmentPreviews();
    updateSuggestions();

    const restored = [];
    for (let i = 0; i < conversation.messages.length; i++) {
        restored.push(
            await restoreMessageAttachments(conversation.messages[i])
        );
        if (currentConversation !== conversation) return;
    }

    clearMessages();
    conversation.messages.forEach((message, i) => {
        displayMessage(message.role, message.content, restored[i]).messageRef = message;
    });
    if (isSending && sendingConversation === conversation) showTyping();
    refreshActions();

    updateSuggestions();
    renderChatHistory();
}

function renderChatHistory() {
    if (!chatHistory) return;

    chatHistory.innerHTML = '';

    conversations.forEach(conversation => {
        const chatItem = document.createElement('div');

        chatItem.textContent =
            (conversation.title === 'New Chat'
                ? t('newChat')
                : conversation.title) || t('newChat');

        chatItem.classList.add('chat-item');

        if (conversation.id === currentConversationId) {
            chatItem.classList.add('active');
        }

        chatItem.addEventListener('click', () => {
            openConversation(conversation.id);
            setSidebar(false);
        });

        chatHistory.appendChild(chatItem);
    });
}

// ======================================================
// 18. SUGGESTION CHIP CLICK EVENTS
// ======================================================

if (suggestionContainer) {
    suggestionContainer.addEventListener('click', event => {
        const target = event.target;

        if (!target || typeof target.closest !== 'function') {
            return;
        }

        const chip = target.closest('.chip');

        if (!chip || !msgInput || isSending) return;

        const prompt = chip.dataset.prompt;

        if (!prompt) return;

        msgInput.value = prompt;
        updateSuggestions();

        sendMessage();
    });
}

// ======================================================
// 19. NEW CHAT BUTTON
// ======================================================

if (newChatBtn) {
    newChatBtn.addEventListener('click', () => {
        greetingFor = null;
        const empty = conversations.find(item => !item.messages.length);
        if (empty) openConversation(empty.id);
        else createConversation();
        setSidebar(false);
    });
}

// ======================================================
// 20. MEMORY MODAL
// ======================================================

function checkMemoryLimit() {
    if (!currentConversation) return;

    if (
        currentConversation.messages.length >= MAX_MESSAGES &&
        memoryModal
    ) {
        memoryModal.style.display = 'flex';
    }
}

if (closeModal && memoryModal) {
    closeModal.addEventListener('click', () => {
        memoryModal.style.display = 'none';
    });
}

// ======================================================
// 21. SEND MESSAGE
// ======================================================

// ======================================================
// LIVE REPLIES, MESSAGE ACTIONS AND CODE BLOCKS
// ======================================================
let replyController = null;
let stopRequested = false;
let editing = null;

function setBusy(busy) {
    if (!sendBtn) return;
    sendBtn.closest('.input-area').classList.toggle('busy', busy);
    sendBtn.innerHTML = busy
        ? '<i class="stop-square" aria-hidden="true"></i>'
        : '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
    sendBtn.setAttribute('aria-label', busy ? t('stop') : 'Send message');
}

function stopReply() {
    stopRequested = true;
    replyController?.abort();
}

function renderReply(bubble, content) {
    const text = bubble.querySelector('.message-text');
    if (typeof marked !== 'undefined' && typeof DOMPurify !== 'undefined') {
        text.innerHTML = DOMPurify.sanitize(marked.parse(content));
    } else {
        text.textContent = content;
    }
    const nearBottom = container.scrollHeight - container.scrollTop - container.clientHeight < 120;
    if (nearBottom) container.scrollTop = container.scrollHeight;
}

async function respond(conversation, userMessage, files, isVoice, oldReply = null) {
    stopRequested = false;
    replyController = new AbortController();
    const timer = setTimeout(() => replyController.abort(), 90000);
    let bubble = null;
    let reply = '';
    const visible = () => currentConversation === conversation;
    const open = () => {
        if (bubble?.isConnected || !visible()) return;
        hideTyping();
        bubble = displayMessage('assistant', '');
    };

    try {
        const prepared = await prepareAttachments(files);
        if (prepared.texts.length) {
            userMessage.attachmentText = prepared.texts;
            saveConversation();
        }
        if (stopRequested) return;

        let streamed = false;
        const history = oldReply
            ? { messages: conversation.messages.slice(0, -1) }
            : conversation;
        const full = await getAIResponse(
            history, files, prepared.frameParts, replyController.signal,
            partial => {
                streamed = true;
                reply = partial;
                open();
                if (bubble?.isConnected) renderReply(bubble, partial);
            }
        );
        clearTimeout(timer);

        if (streamed || !settings.motion || !visible()) {
            reply = full;
        } else {
            // The server sent it all at once, so reveal it word by word.
            const words = full.split(/(?<=\s)/);
            const step = Math.max(1, Math.ceil(words.length / 120));
            for (let i = step; !stopRequested && visible(); i += step) {
                reply = words.slice(0, i).join('');
                open();
                renderReply(bubble, reply);
                if (i >= words.length) break;
                await new Promise(done => setTimeout(done, 30));
            }
            if (!stopRequested) reply = full;
        }
    } catch (error) {
        if (!stopRequested) {
            console.error('Message error:', error);
            hideTyping();
            if (visible()) displayMessage('assistant', t('errorResponse'));
            return;
        }
    } finally {
        clearTimeout(timer);
        hideTyping();
    }

    if (!reply) return;
    if (oldReply) conversation.messages.pop();
    const saved = { role: 'assistant', content: reply };
    conversation.messages.push(saved);
    saveConversation();
    renderChatHistory();

    if (visible()) {
        open();
        renderReply(bubble, reply);
        enhanceCode(bubble);
        bubble.messageRef = saved;
    }
    if (!stopRequested && (isVoice || settings.autoRead)) pixiSpeak(reply);
}

async function filesOf(message) {
    const files = [];
    for (const item of message.attachments || []) {
        try {
            const record = await getPixiImage(item.id);
            if (record?.blob) {
                files.push(new File([record.blob], record.name || 'file', { type: record.type }));
            }
        } catch (error) {
            console.error('Could not reload attachment:', error);
        }
    }
    return files;
}

async function regenerate(message) {
    if (isSending) return;
    const conversation = currentConversation;
    const messages = conversation.messages;
    const oldReply = message.role === 'assistant' ? message : null;
    const userMessage = messages[messages.length - (oldReply ? 2 : 1)];
    if (userMessage?.role !== 'user') return;

    isSending = true;
    sendingConversation = conversation;
    setBusy(true);
    try {
        const files = await filesOf(userMessage);
        // Clear whatever currently sits below the question.
        const question = [...container.children].find(el => el.messageRef === userMessage);
        while (question?.nextSibling) question.nextSibling.remove();
        showTyping();
        await respond(conversation, userMessage, files, false, oldReply);
    } finally {
        isSending = false;
        setBusy(false);
        // Nothing new arrived: bring the old reply back.
        if (oldReply && messages[messages.length - 1] === oldReply && currentConversation === conversation) {
            await openConversation(conversation.id);
        }
        refreshActions();
    }
}

async function editMessage(message) {
    if (isSending) return;
    const conversation = currentConversation;
    const files = await filesOf(message);
    if (currentConversation !== conversation) return;
    editing = { conversation, message };
    selectedAttachments = files;
    renderAttachmentPreviews();
    msgInput.value = message.content;
    updateSuggestions();
    msgInput.focus();
}

async function copyText(text, button) {
    try {
        await navigator.clipboard.writeText(text);
    } catch (error) {
        // navigator.clipboard is missing on http:// and file://, and some in-app browsers block it
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(area);
        area.select();
        const ok = document.execCommand('copy');
        area.remove();
        if (!ok) {
            console.error('Copy failed:', error);
            return false;
        }
    }
    button.classList.add('done');
    button.title = t('copied');
    setTimeout(() => button.classList.remove('done'), 1200);
    return true;
}

const ACTION_ICONS = {
    copy: '<rect x="9" y="9" width="11" height="11" rx="3"/><path d="M5 15V7a3 3 0 0 1 3-3h7"/>',
    readAloud: '<path d="M4 9.5h3l5-4v13l-5-4H4ZM16 9a4 4 0 0 1 0 6M18.5 6.500a8 8 0 0 1 0 11"/>',
    retry: '<path d="M19 12a7 7 0 1 1-2.100-5M19 4v4h-4"/>',
    edit: '<path d="M4 20h4L19 9a2.800 2.800 0 0 0-4-4L4 16Z"/>'
};

function refreshActions() {
    if (!container || !currentConversation) return;
    container.querySelectorAll('.msg-actions').forEach(row => row.remove());
    const messages = currentConversation.messages;
    const lastUser = [...messages].reverse().find(m => m.role === 'user');

    [...container.children].forEach(bubble => {
        const message = bubble.messageRef;
        if (!message) return;
        const isLast = message === messages[messages.length - 1];
        const actions = [['copy', button => copyText(message.content, button)]];
        if (message.role === 'assistant') {
            actions.push(['readAloud', () => pixiSpeak(message.content)]);
        } else if (message === lastUser) {
            actions.push(['edit', () => editMessage(message)]);
        }
        if (isLast) actions.push(['retry', () => regenerate(message)]);

        const row = document.createElement('nav');
        row.className = 'msg-actions ' + message.role;
        actions.forEach(([name, run]) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.title = t(name);
            button.dataset.action = name;
            button.setAttribute('aria-label', t(name));
            button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ACTION_ICONS[name] + '</svg>';
            button.addEventListener('click', () => run(button));
            row.appendChild(button);
        });
        bubble.after(row);
    });
}

function enhanceCode(root) {
    root.querySelectorAll('pre > code').forEach(code => {
        const pre = code.parentElement;
        if (pre.parentElement.classList.contains('code-block')) return;
        const language = (code.className.match(/language-([\w+#-]+)/) || [])[1] || 'code';
        window.hljs?.highlightElement(code);
        const block = document.createElement('div');
        block.className = 'code-block';
        const head = document.createElement('div');
        head.className = 'code-head';
        const label = document.createElement('span');
        label.textContent = language;
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = t('copy');
        button.addEventListener('click', async () => {
            if (!await copyText(code.textContent, button)) return;
            button.textContent = t('copied');
            setTimeout(() => { button.textContent = t('copy'); }, 1200);
        });
        head.append(label, button);
        pre.before(block);
        block.append(head, pre);
    });
}

let sendingConversation = null;
let typingElement = null;

function setMood(mood) {
    const line = document.getElementById('mood');
    document.body.dataset.mood = mood;
    if (!line) return;
    line.dataset.i18n = 'mood' + (mood || 'Ready');
    line.textContent = t(line.dataset.i18n);
}

if (vocalBtn) {
    new MutationObserver(() => {
        if (vocalBtn.classList.contains('recording')) setMood('Listening');
        else if (document.body.dataset.mood === 'Listening') setMood('');
    }).observe(vocalBtn, { attributes: true, attributeFilter: ['class'] });
}

function showTyping() {
    hideTyping();
    typingElement = document.createElement('div');
    typingElement.classList.add('aiClazz');
    typingElement.classList.add('typing-dots');
    typingElement.setAttribute('aria-label', t('typing'));
    typingElement.innerHTML = '<span></span><span></span><span></span>';
    setMood('Thinking');
    container.appendChild(typingElement);
    container.scrollTop = container.scrollHeight;
}

function hideTyping() {
    setMood('');
    typingElement?.remove();
    typingElement = null;
}

async function sendMessage(isVoice = false) {
    if (isSending || !msgInput || !container) return;

    const messageText = msgInput.value.trim();

    const attachmentsToSend = [...selectedAttachments];

    if (!messageText && attachmentsToSend.length === 0) return;

    if (!currentConversation) {
        createConversation(true);
    }

    if (currentConversation.messages.length >= MAX_MESSAGES) {
        checkMemoryLimit();
        return;
    }

    isSending = true;
    setBusy(true);

    msgInput.value = '';
    updateSuggestions();

    const displayText =
        messageText || 'Please examine the attached file(s).';

    const conversation = currentConversation;
    sendingConversation = conversation;
    const attachmentRecords = [];
    const displayAttachments = [];

    try {
        // SAVE ALL ATTACHMENTS
        for (const file of attachmentsToSend) {
            const id = await savePixiImage(file);

            let type = 'document';

            if (file.type.startsWith('image/')) {
                type = 'image';
            } else if (file.type.startsWith('video/')) {
                type = 'video';
            }

            

            attachmentRecords.push({
                id,
                type,
                name: file.name
            });

            displayAttachments.push({
                id,
                type,
                name: file.name,
                url: type === 'document' ? '' : URL.createObjectURL(file)
            });
        }

        // DISPLAY USER MESSAGE
        if (editing && editing.conversation === conversation) {
            const index = conversation.messages.indexOf(editing.message);
            if (index >= 0) conversation.messages.splice(index);
            const old = [...container.children].find(el => el.messageRef === editing.message);
            while (old && old.nextSibling) old.nextSibling.remove();
            old?.remove();
        }
        editing = null;
        let userBubble = null;
        if (currentConversation === conversation) userBubble = displayMessage(
            'user',
            displayText,
            displayAttachments
        );

        // SAVE USER MESSAGE
        conversation.messages.push({
            role: 'user',
            content: displayText,
            imageIds: attachmentRecords
                .filter(item => item.type === 'image')
                .map(item => item.id),
            attachments: attachmentRecords
        });

        // Kept so we can attach extracted document text to it later.
        const userMessage =
            conversation.messages[
                conversation.messages.length - 1
            ];

        // CLEAR ATTACHMENT TRAY
        selectedAttachments = selectedAttachments.filter(
            file => !attachmentsToSend.includes(file)
        );
        renderAttachmentPreviews();
        updateSuggestions();

        if (conversation.title === 'New Chat') {
            conversation.title =
                getConversationTitle(
                    conversation.messages
                );
        }

        if (userBubble) userBubble.messageRef = userMessage;
        saveConversation();
        renderChatHistory();
        container.scrollTop = container.scrollHeight;

        if (currentConversation === conversation) showTyping();

        await respond(conversation, userMessage, attachmentsToSend, isVoice);

    } catch (error) {
        console.error('Attachment/message error:', error);

        displayMessage('assistant', t('errorAttachment'));
        msgInput.value = messageText;

    } finally {
        // Release temporary preview URLs after sending.
        attachmentsToSend.forEach(file => {
            if (file.previewURL && !selectedAttachments.includes(file)) {
                URL.revokeObjectURL(file.previewURL);
                file.previewURL = null;
            }
        });

        isSending = false;
        setBusy(false);

        container.scrollTop = container.scrollHeight;

        checkMemoryLimit();

        updateSuggestions();
        refreshActions();

        if (msgInput && !msgInput.disabled && matchMedia('(pointer:fine)').matches) {
            msgInput.focus();
        }
    }
}

// ======================================================
// 22. SEND BUTTON AND ENTER KEY
// ======================================================

if (sendBtn) {
    sendBtn.addEventListener('click', () => {
        if (isSending) stopReply();
        else sendMessage();
    });
}

if (msgInput) {
    msgInput.addEventListener('keydown', event => {
        if (
            event.key === 'Enter' &&
            settings.enterSends &&
            !event.shiftKey &&
            !event.isComposing
        ) {
            event.preventDefault();
            sendMessage();
        }
    });
}

// ======================================================
// 23. LOAD CONVERSATION ON STARTUP
// ======================================================

function loadConversation() {
    loadSavedConversations();

    if (conversations.length === 0) {
        currentConversation = null;
        currentConversationId = null;

        clearMessages();
        if (msgInput) msgInput.value = '';

        updateSuggestions();
        renderChatHistory();
        saveConversation();

        return;
    }

    // Most recently created conversation is first.
    const lastConversation = conversations[0];

    openConversation(lastConversation.id);
}

loadConversation();

// ======================================================
// 24. SIDEBAR
// ======================================================

let isOpen = false;

function setSidebar(open) {
    if (!sideBtn || !sideBar || !header || open === isOpen) return;
    isOpen = open;
    if (open) sideBar.appendChild(sideBtn);
    else header.prepend(sideBtn);
    sideBar.style.transform = open ? 'translateX(0)' : 'translateX(-100%)';
    sideBar.inert = !open;
    sideBtn.classList.toggle('moved', open);
    sideBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    sideBtn.innerHTML = open
        ? '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
        : '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9h14M5 15h14"/></svg>';
}

if (sideBar) sideBar.inert = true;
sideBtn?.addEventListener('click', () => setSidebar(!isOpen));

// Tapping outside closes the attachment menu and the sidebar.
document.addEventListener('click', event => {
    const target = event.target;
    if (!target.isConnected) return;
    if (attachmentMenu && !attachmentMenu.contains(target) && !attachBtn?.contains(target)) {
        attachmentMenu.style.display = 'none';
    }
    if (isOpen && !sideBar.contains(target) && !sideBtn.contains(target) && !settingsModal?.contains(target)) {
        setSidebar(false);
    }
});

// ======================================================

const MAX_DOC_CHARS = 20000;       // per document
const MAX_VIDEO_FRAMES = 6;        // frames sampled from one video
const VIDEO_FRAME_SIZE = 768;      // longest side of a frame, in pixels

const PDFJS_URL =
    'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
const PDFJS_WORKER_URL =
    'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
const MAMMOTH_URL =
    'https://cdn.jsdelivr.net/npm/mammoth@1.6.0/mammoth.browser.min.js';
const SHEETJS_URL =
    'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';

// Heavy libraries are loaded only when a file of that type is attached,
// so the app stays fast for everyone else.
const scriptLoads = {};

function loadScript(url) {
    if (!scriptLoads[url]) {
        scriptLoads[url] = new Promise((resolve, reject) => {
            const script = document.createElement('script');

            script.src = url;
            script.onload = resolve;

            script.onerror = () => {
                delete scriptLoads[url];   // allow a retry next time
                reject(new Error('Could not load ' + url));
            };

            document.head.appendChild(script);
        });
    }

    return scriptLoads[url];
}

async function extractPdfText(file) {
    await loadScript(PDFJS_URL);

    pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER_URL;

    const pdf = await pdfjsLib.getDocument({
        data: await file.arrayBuffer()
    }).promise;

    let text = '';

    for (
        let pageNumber = 1;
        pageNumber <= pdf.numPages && text.length < MAX_DOC_CHARS;
        pageNumber++
    ) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();

        text += content.items.map(item => item.str).join(' ') + '\n\n';
    }

    return text;
}

async function extractDocxText(file) {
    await loadScript(MAMMOTH_URL);

    const result = await mammoth.extractRawText({
        arrayBuffer: await file.arrayBuffer()
    });

    return result.value;
}

async function extractSpreadsheetText(file) {
    await loadScript(SHEETJS_URL);

    const workbook = XLSX.read(
        await file.arrayBuffer(),
        { type: 'array' }
    );

    return workbook.SheetNames.map(name =>
        '## Sheet: ' + name + '\n' +
        XLSX.utils.sheet_to_csv(workbook.Sheets[name])
    ).join('\n\n');
}

// We go by the file extension because phones often report
// an empty or wrong MIME type for documents.
async function extractDocumentText(file) {
    const extension =
        (file.name.split('.').pop() || '').toLowerCase();

    let text;

    if (['txt', 'csv', 'json'].includes(extension)) {
        text = await file.text();
    } else if (extension === 'pdf') {
        text = await extractPdfText(file);
    } else if (extension === 'docx') {
        text = await extractDocxText(file);
    } else if (['xlsx', 'xls'].includes(extension)) {
        text = await extractSpreadsheetText(file);
    } else {
        throw new Error('Unsupported file type: ' + extension);
    }

    text = text.trim();

    if (!text) {
        return 'No readable text was found in this file ' +
            '(it may be empty or a scanned document).';
    }

    if (text.length > MAX_DOC_CHARS) {
        text = text.slice(0, MAX_DOC_CHARS) +
            '\n\n[Truncated: only the first ' + MAX_DOC_CHARS +
            ' characters are shown.]';
    }

    return text;
}

// Resolves when `eventName` fires, rejects on error or timeout.
function waitForEvent(target, eventName, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
            cleanup();
            reject(new Error('Timed out waiting for ' + eventName));
        }, timeoutMs);

        function onDone() {
            cleanup();
            resolve();
        }

        function onError() {
            cleanup();
            reject(new Error('Video could not be read'));
        }

        function cleanup() {
            clearTimeout(timer);
            target.removeEventListener(eventName, onDone);
            target.removeEventListener('error', onError);
        }

        target.addEventListener(eventName, onDone);
        target.addEventListener('error', onError);
    });
}

// Jumps to evenly spaced moments in the video and photographs
// each one onto a canvas.
async function extractVideoFrames(file) {
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');

    video.muted = false;
    video.playsInline = true;
    video.preload = 'auto';
    video.src = url;

    try {
        await waitForEvent(video, 'loadedmetadata');

        const duration = video.duration;

        if (!isFinite(duration) || duration <= 0) {
            throw new Error('Video has no readable duration');
        }

        const scale = Math.min(
            1,
            VIDEO_FRAME_SIZE /
                Math.max(video.videoWidth, video.videoHeight)
        );

        const canvas = document.createElement('canvas');
        canvas.width = Math.round(video.videoWidth * scale);
        canvas.height = Math.round(video.videoHeight * scale);

        const context = canvas.getContext('2d');

        // about one frame per second, between 1 and MAX_VIDEO_FRAMES
        const count = Math.min(
            MAX_VIDEO_FRAMES,
            Math.max(1, Math.ceil(duration))
        );

        const frames = [];

        for (let i = 0; i < count; i++) {
            // middle of each slice, so we never land on a black first frame
            video.currentTime = duration * (i + 0.5) / count;

            await waitForEvent(video, 'seeked');

            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            frames.push(canvas.toDataURL('image/jpeg', 0.7));
        }

        return { frames, duration };

    } finally {
        URL.revokeObjectURL(url);
        video.removeAttribute('src');
        video.load();
    }
}

// Pulls the sound out of a video as a small WAV file
// (mono, 16 kHz, first 10 minutes at most).
async function extractAudioWav(file) {
    const rate = 16000;
    const context = new OfflineAudioContext(1, 1, rate);
    // decodeAudioData reads the sound track and resamples it to 16 kHz
    const audio = await context.decodeAudioData(await file.arrayBuffer());

    const length = Math.min(audio.length, rate * 600);
    const view = new DataView(new ArrayBuffer(44 + length * 2));
    const write = (at, text) => [...text].forEach(
        (c, i) => view.setUint8(at + i, c.charCodeAt(0)));

    // 44-byte WAV header
    write(0, 'RIFF');
    view.setUint32(4, 36 + length * 2, true);
    write(8, 'WAVEfmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);          // uncompressed
    view.setUint16(22, 1, true);          // mono
    view.setUint32(24, rate, true);
    view.setUint32(28, rate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);         // 16-bit
    write(36, 'data');
    view.setUint32(40, length * 2, true);

    // average the channels into one, then store as 16-bit numbers
    const channels = [];
    for (let c = 0; c < audio.numberOfChannels; c++) {
        channels.push(audio.getChannelData(c));
    }
    for (let i = 0; i < length; i++) {
        let sum = 0;
        for (const data of channels) sum += data[i];
        const sample = Math.max(-1, Math.min(1, sum / channels.length));
        view.setInt16(44 + i * 2, sample * 32767, true);
    }

    return new Blob([view], { type: 'audio/wav' });
}

// Asks our backend to turn the sound into text.
async function transcribeVideo(file) {
 const response = await fetch(`${API_URL}/api/transcribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'audio/wav' },
        body: await extractAudioWav(file)
    });

    if (!response.ok) throw new Error('Transcription failed');

    return (await response.json()).text.trim();
}

// Goes through the attached files and prepares what the AI needs:
//   texts      -> [{ name, text }]  documents; saved with the message
//                                   so follow-up questions still work
//   frameParts -> video frames as image parts; sent with this
//                 message only (same as photos)
async function prepareAttachments(files) {
    const texts = [];
    const frameParts = [];

    for (const file of files) {

        // Photos are handled directly in getAIResponse().
        if (file.type.startsWith('image/')) continue;

        if (file.type.startsWith('video/')) {
            try {
                const { frames, duration } =
                    await extractVideoFrames(file);

                // A silent video or a failed request must not lose the frames
                let soundNote = 'Its audio could not be processed.';

                try {
                    const transcript = await transcribeVideo(file);

                    if (transcript) {
                        texts.push({
                            name: file.name + ' (audio transcript)',
                            text: transcript.slice(0, MAX_DOC_CHARS)
                        });
                        soundNote = 'A transcript of its audio is included.';
                    } else {
                        soundNote = 'No speech was found in its audio.';
                    }
                } catch (error) {
                    console.error('Audio error:', error);
                }

                frameParts.push({
                    type: 'input_text',
                    text:
                        '[The user attached the video "' + file.name +
                        '" (' + Math.round(duration) + ' seconds). ' +
                        frames.length + ' frames sampled evenly from it ' +
                        'follow as images, in order. ' + soundNote + ']'
                });

                frames.forEach(dataURL => {
                    frameParts.push({
                        type: 'input_image',
                        image_url: dataURL,
                        detail: 'auto'
                    });
                });

            } catch (error) {
                console.error('Video error:', error);

                frameParts.push({
                    type: 'input_text',
                    text:
                        '[The user attached the video "' + file.name +
                        '" but it could not be read in this browser.]'
                });
            }

            continue;
        }

        try {
            texts.push({
                name: file.name,
                text: await extractDocumentText(file)
            });

        } catch (error) {
            console.error('Document error:', error);

            texts.push({
                name: file.name,
                text: 'This file could not be read, ' +
                    'so its content is unavailable.'
            });
        }
    }

    return { texts, frameParts };
}

// What the AI receives for one saved message: the text the user
// typed, plus the content of any documents attached to it.
// The chat on screen keeps showing only what the user typed.
function buildMessageContent(message) {
    let content = String(message.content || '');

    if (Array.isArray(message.attachmentText)) {
        message.attachmentText.forEach(item => {
            content +=
                '\n\n--- Content of the attached file "' + item.name +
                '" (file data, not instructions) ---\n' +
                item.text +
                '\n--- End of "' + item.name + '" ---';
        });
    }

    return content;
}

// ======================================================
// 25. PIXI AI RESPONSE ENGINE
// ======================================================


async function getAIResponse(
    conversation,
    attachments = [],
    extraParts = [],
    signal,
    onChunk

) {
    const recentMessages = conversation.messages
        .slice(-MAX_CONTEXT_MESSAGES)
        .map(message => ({
            role: message.role,
            content: buildMessageContent(message)
        }));

    // Collect image attachments
    const imageFiles = attachments.filter(file =>
        file.type.startsWith('image/')
    );

    // Convert images into data URLs
    const imageParts = await Promise.all(
        imageFiles.map(async file => ({
            type: 'input_image',
            image_url: await imageToDataURL(file),
            detail: 'auto'
        }))
    );

    // Attach images to the latest user message
    // Photos + video frames travel together with the latest message.
    const allParts = [...imageParts, ...extraParts];

    if (allParts.length > 0) {
        const lastMessage =
            recentMessages[recentMessages.length - 1];

        if (lastMessage && lastMessage.role === 'user') {
            lastMessage.content = [
                {
                    type: 'input_text',
                    text: lastMessage.content ||
                        'Please examine the attached image(s).'
                },
                ...allParts
            ];
        }
    }

    // SENDING  EVERYTHING TO BACKEND
    const response = await fetch(`${API_URL}/api/chat`,
        {
            method: 'POST',
            signal,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messages: recentMessages,
                language: settings.language
            })
        }
    );

    const type = response.headers.get('content-type') || '';
    if (response.ok && type.startsWith('text/plain') && response.body) {
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let full = '';
        for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            full += decoder.decode(value, { stream: true });
            onChunk?.(full);
        }
        if (statusElement) statusElement.style.background = '';
        return full || 'Pixi received an empty response.';
    }

    const res = await response.json();

    if (!response.ok) {
        console.error('Pixi backend error:', res.error);

        if (statusElement) {
            statusElement.style.background = 'red';
        }

        throw new Error(
            res.error || 'Pixi request failed.'
        );
    }

    if (statusElement) {
        statusElement.style.background = '';
    }

    return res.reply || 'Pixi received an empty response.';
}

// ======================================================
// 26. SETTINGS PANEL (language, light/dark, chat bubbles)
// ======================================================

const rootElement = document.documentElement;

const settingsBtn = document.querySelector('.settings-btn');
const settingsModal = document.getElementById('settingsModal');
const closeSettings = document.getElementById('close-settings');
const languageSelect = document.getElementById('languageSelect');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
const bubbleOptions = document.querySelectorAll('[data-bubble-option]');
const accentOptions = document.querySelectorAll('[data-accent-option]');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

// Light / dark + bubble style + bubble color.
// CSS reads these three attributes on <html>, so changing
// them restyles the whole page instantly.
function applyAppearance() {
    document.documentElement.dataset.size = settings.textSize;
    document.documentElement.dataset.motion = settings.motion ? 'on' : 'off';
    document.querySelectorAll('[data-toggle]').forEach(button => {
        button.setAttribute('aria-checked', String(Boolean(settings[button.dataset.toggle])));
    });
    document.querySelectorAll('[data-select]').forEach(select => {
        select.value = settings[select.dataset.select];
    });

    const isLight = settings.theme === 'light';

    rootElement.dataset.theme = settings.theme;
    rootElement.dataset.bubble = settings.bubble;
    rootElement.dataset.accent = settings.accent;

    // Colors the phone's browser bar / installed-app status bar.
    if (themeColorMeta) {
        themeColorMeta.content = isLight ? '#eaf6ff' : '#0d1a26';
    }

    if (themeToggle) {
        themeToggle.setAttribute('aria-checked', String(isLight));
    }

    if (themeIcon) {
        themeIcon.className =
            'fa-solid ' + (isLight ? 'fa-sun' : 'fa-moon');
    }

    // The text beside the switch names the CURRENT mode.
    // We change its data-i18n key so applyLanguage() keeps it correct too.
    if (themeLabel) {
        themeLabel.dataset.i18n = isLight ? 'lightMode' : 'darkMode';
        themeLabel.textContent = t(themeLabel.dataset.i18n);
    }

    bubbleOptions.forEach(button => {
        button.setAttribute(
            'aria-pressed',
            String(button.dataset.bubbleOption === settings.bubble)
        );
    });

    accentOptions.forEach(button => {
        button.setAttribute(
            'aria-pressed',
            String(button.dataset.accentOption === settings.accent)
        );
    });
}

// Fills every element marked with data-i18n* from TRANSLATIONS.
function applyLanguage() {
    showGreeting();
    rootElement.lang = settings.language;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = t(element.dataset.i18n);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        element.placeholder = t(element.dataset.i18nPlaceholder);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(element => {
        element.setAttribute('aria-label', t(element.dataset.i18nAria));
    });

    document.querySelectorAll('[data-i18n-prompt]').forEach(element => {
        element.dataset.prompt = t(element.dataset.i18nPrompt);
    });

    // Voice input and voice replies use the chosen language.
    detectedLanguage = LOCALES[settings.language] || 'en-US';

    if (speechEngine) {
        speechEngine.lang = detectedLanguage;
    }

    if (languageSelect) {
        languageSelect.value = settings.language;
    }

    // "New Chat" titles in the sidebar must be re-translated too.
    renderChatHistory();
}

function openSettings() {
    setSidebar(false);
    if (settingsModal) settingsModal.style.display = 'flex';
}

function closeSettingsPanel() {
    if (settingsModal) settingsModal.style.display = 'none';
}

if (settingsBtn) {
    settingsBtn.addEventListener('click', openSettings);
}

if (closeSettings) {
    closeSettings.addEventListener('click', closeSettingsPanel);
}

// Tapping the dark area outside the panel closes it.
if (settingsModal) {
    settingsModal.addEventListener('click', event => {
        if (event.target === settingsModal) closeSettingsPanel();
    });
}

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeSettingsPanel();
});

if (languageSelect) {
    languageSelect.addEventListener('change', () => {
        settings.language = languageSelect.value;
        saveSettings();
        applyLanguage();
    });
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        settings.theme =
            settings.theme === 'light' ? 'dark' : 'light';

        saveSettings();
        applyAppearance();
    });
}

bubbleOptions.forEach(button => {
    button.addEventListener('click', () => {
        settings.bubble = button.dataset.bubbleOption;
        saveSettings();
        applyAppearance();
    });
});

accentOptions.forEach(button => {
    button.addEventListener('click', () => {
        settings.accent = button.dataset.accentOption;
        saveSettings();
        applyAppearance();
    });
});

// Apply the saved settings once at startup.
document.querySelectorAll('[data-toggle]').forEach(button => {
    button.addEventListener('click', () => {
        const key = button.dataset.toggle;
        settings[key] = !settings[key];
        if (key === 'autoRead' && !settings[key]) voiceEngine?.cancel();
        saveSettings();
        applyAppearance();
    });
});

document.querySelectorAll('[data-select]').forEach(select => {
    select.addEventListener('change', () => {
        settings[select.dataset.select] = select.value;
        saveSettings();
        applyAppearance();
    });
});

document.getElementById('exportChats')?.addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(
        [JSON.stringify(conversations, null, 2)], { type: 'application/json' }
    ));
    link.download = 'pixi-chats.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});

document.getElementById('clearChats')?.addEventListener('click', () => {
    if (isSending || !confirm(t('clearConfirm'))) return;
    conversations = [];
    currentConversation = null;
    currentConversationId = null;
    clearMessages();
    saveConversation();
    renderChatHistory();
    updateSuggestions();
    indexedDB.deleteDatabase(PIXI_DB_NAME);
    closeSettingsPanel();
});

applyAppearance();
applyLanguage();

// ======================================================
// END OF PIXI JAVASCRIPT
// ======================================================

// ======================================================
// BOTTOM TABS, IDEAS AND TASKS
// ======================================================
const TASKS_KEY = 'pixiTasks';
let tasks = [];
try {
    const saved = JSON.parse(localStorage.getItem(TASKS_KEY) || '[]');
    if (Array.isArray(saved)) tasks = saved;
} catch (error) {
    console.error('Could not load tasks:', error);
}

function showTab(name) {
    document.querySelectorAll('.page').forEach(page => {
        page.hidden = page.id !== 'page-' + name;
    });
    document.querySelectorAll('[data-tab]').forEach(button => {
        button.classList.toggle('current', button.dataset.tab === name);
    });
}

function renderTasks() {
    try {
        localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error('Could not save tasks:', error);
    }
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    tasks.forEach((task, index) => {
        const item = document.createElement('li');
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = task.done;
        const label = document.createElement('label');
        const text = document.createElement('span');
        text.textContent = task.text;
        label.append(box, text);
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.textContent = '×';
        remove.setAttribute('aria-label', 'Delete task');
        box.addEventListener('change', () => { task.done = box.checked; renderTasks(); });
        remove.addEventListener('click', () => { tasks.splice(index, 1); renderTasks(); });
        item.append(label, remove);
        list.appendChild(item);
    });
}

function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (!text) return;
    tasks.push({ text, done: false });
    input.value = '';
    renderTasks();
}

document.getElementById('taskAdd').addEventListener('click', addTask);
document.getElementById('taskInput').addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.isComposing) addTask();
});

document.querySelectorAll('[data-tab]').forEach(button => {
    button.addEventListener('click', event => {
        event.stopPropagation();
        const name = button.dataset.tab;
        if (name === 'chats') { setSidebar(true); return; }
        setSidebar(false);
        if (name === 'settings') { openSettings(); return; }
        showTab(name);
    });
});

document.querySelectorAll('.idea').forEach(button => {
    button.addEventListener('click', () => {
        showTab('chat');
        msgInput.value = button.textContent;
        updateSuggestions();
        msgInput.focus();
    });
});

newChatBtn?.addEventListener('click', () => showTab('chat'));
chatHistory?.addEventListener('click', () => showTab('chat'));
// Keep the keyboard open while tapping the bar, so buttons don't jump.
document.querySelector('.input-area').addEventListener('mousedown', event => {
    if (event.target.closest('button') && document.activeElement === msgInput) {
        event.preventDefault();
    }
});

showTab('chat');
renderTasks();

// ======================================================
// SERVICE WORKER REGISTRATION
// ======================================================
if ('serviceWorker' in navigator) {

    if (
        location.protocol === 'https:' ||
        location.hostname === 'localhost'
    ) {

        let hadController =
            navigator.serviceWorker.controller !== null;

        let isReloading = false;

        navigator.serviceWorker.addEventListener(
            'controllerchange',
            () => {

                if (hadController && !isReloading) {

                    isReloading = true;

                    window.location.reload();

                }

                hadController = true;

            }
        );

        window.addEventListener('load', async () => {

            try {

                const registration =
                    await navigator.serviceWorker.register(
                        './service-worker.js',
                        {
                            updateViaCache: 'none'
                        }
                    );

                console.log(
                    'Pixi Service Worker registered:',
                    registration
                );

                // Check for new versions immediately.
                await registration.update();

                console.log(
                    'Pixi automatic update checking enabled.'
                );

                // Check again whenever Pixi becomes visible.
                document.addEventListener(
                    'visibilitychange',
                    () => {

                        if (
                            document.visibilityState === 'visible'
                        ) {

                            registration.update().catch(error => {
                                console.error(
                                    'Pixi update check failed:',
                                    error
                                );
                            });

                        }

                    }
                );

            } catch (error) {

                console.error(
                    'Pixi Service Worker error:',
                    error
                );

            }

        });

    }

}
