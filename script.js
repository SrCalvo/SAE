document.addEventListener('DOMContentLoaded', function() {
    // 1. Elementos de Navegación y Pantallas
    const screens = {
        welcome: document.getElementById('screen-welcome'),
        age: document.getElementById('screen-age'),
        dashboard: document.getElementById('screen-dashboard'),
        emotions: document.getElementById('screen-emotions'),
        chat: document.getElementById('screen-chat'),
        activities: document.getElementById('screen-activities'),
        settings: document.getElementById('screen-settings')
    };

    const nav = {
        bar: document.getElementById('main-nav'),
        dashboard: document.getElementById('nav-dashboard'),
        activities: document.getElementById('nav-activities'),
        settings: document.getElementById('nav-settings'),
        sos: document.getElementById('nav-sos')
    };

    // 2. Elementos de Interacción (Botones principales)
    const btnToAge = document.getElementById('btn-to-age');
    const btnStartSae = document.getElementById('btn-start-sae');
    const ageButtons = document.querySelectorAll('#age-selector .select-card');
    const btnToEmotions = document.getElementById('btn-to-emotions');
    const btnToChat = document.getElementById('btn-to-chat');
    const btnToActivities = document.getElementById('btn-to-activities-dash');
    const aliasInput = document.getElementById('alias-input');
    const greetingTitle = document.getElementById('greeting-title');

    // Elementos originales (Formulario y Resultados)
    const supportForm = document.getElementById('support-form');
    const resultSection = document.getElementById('result-section');
    const generatedPrompt = document.getElementById('generated-prompt');
    const newRequestBtn = document.getElementById('new-request-btn');
    const emotionInputArea = document.getElementById('emotion-input-area');
    const emotionCards = document.querySelectorAll('.btn-emotion');
    const hiddenMood = document.getElementById('mood');
    const btnKidsFinish = document.getElementById('btn-kids-finish');

    // Botones de Regreso
    document.getElementById('btn-back-from-emotions').addEventListener('click', () => showScreen('dashboard'));
    document.getElementById('btn-back-from-chat').addEventListener('click', () => showScreen('dashboard'));

    // Modal SOS
    const modalSos = document.getElementById('modal-sos');
    const btnCloseSos = document.getElementById('btn-close-sos');
    const btnSosAdult = document.getElementById('btn-sos-adult');

    // 3. Estado de la Aplicación
    let appState = {
        ageGroup: 'none', // '3-6', '7-11', '12-15'
        alias: ''
    };

    // 4. Sistema de Preferencias (Local Storage)
    const defaultPrefs = {
        theme: 'theme-menta',
        mode: 'light',
        card: 'card-suave',
        bg: 'bg-limpio',
        text: 'text-normal',
        motion: 'motion-normal'
    };

    function loadPreferences() {
        try {
            const saved = JSON.parse(localStorage.getItem('sae-prefs'));
            return saved ? { ...defaultPrefs, ...saved } : defaultPrefs;
        } catch (e) {
            return defaultPrefs;
        }
    }

    function savePreferences(prefs) {
        try {
            localStorage.setItem('sae-prefs', JSON.stringify(prefs));
        } catch (e) {
            console.warn('LocalStorage no disponible');
        }
    }

    function applyPreferences(prefs) {
        document.body.className = `${prefs.theme} ${prefs.mode} ${prefs.card} ${prefs.bg} ${prefs.text} ${prefs.motion}`;
        updateSettingsUI(prefs);
    }

    let currentPrefs = loadPreferences();
    applyPreferences(currentPrefs);

    // 5. Navegación
    function showScreen(screenName) {
        Object.values(screens).forEach(s => s.classList.add('hidden'));
        Object.values(screens).forEach(s => s.classList.remove('active'));

        if (screens[screenName]) {
            screens[screenName].classList.remove('hidden');
            // Timeout pequeño para la animación de entrada
            setTimeout(() => screens[screenName].classList.add('active'), 50);
        }

        // Mostrar navbar solo después del onboarding
        if (screenName !== 'welcome' && screenName !== 'age') {
            nav.bar.classList.remove('hidden');
        } else {
            nav.bar.classList.add('hidden');
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Eventos de Navegación Básica
    btnToAge.addEventListener('click', () => showScreen('age'));
    
    nav.dashboard.addEventListener('click', () => {
        resetEmotionsForm();
        showScreen('dashboard');
    });
    nav.activities.addEventListener('click', () => showScreen('activities'));
    nav.settings.addEventListener('click', () => showScreen('settings'));
    
    nav.sos.addEventListener('click', () => {
        modalSos.classList.remove('hidden');
    });

    btnCloseSos.addEventListener('click', () => {
        modalSos.classList.add('hidden');
    });

    btnSosAdult.addEventListener('click', () => {
        alert("Simulación: En la versión final, esto enviará un mensaje directo a la persona de confianza registrada.");
    });

    btnToEmotions.addEventListener('click', () => showScreen('emotions'));
    if (btnToChat) btnToChat.addEventListener('click', () => showScreen('chat'));
    btnToActivities.addEventListener('click', () => showScreen('activities'));

    // 6. Lógica de Edad y Alias
    ageButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            ageButtons.forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            appState.ageGroup = this.dataset.val;
            btnStartSae.disabled = false;
        });
    });

    btnStartSae.addEventListener('click', () => {
        const alias = aliasInput.value.trim() || 'amigo';
        appState.alias = alias;
        document.body.setAttribute('data-age', appState.ageGroup);
        greetingTitle.textContent = `¡Hola, ${alias}! Qué bueno verte.`;

        // Ajustar UI según edad
        if(appState.ageGroup === '3-6') {
            btnKidsFinish.style.display = 'block';
        } else {
            btnKidsFinish.style.display = 'none';
        }

        showScreen('dashboard');
    });

    // 7. Configuración (Mi Espacio) - Eventos
    const prefButtons = document.querySelectorAll('#screen-settings button[data-pref]');
    
    function updateSettingsUI(prefs) {
        prefButtons.forEach(btn => {
            const prefType = btn.dataset.pref;
            const prefVal = btn.dataset.val;
            if (prefs[prefType] === prefVal) {
                btn.classList.add('selected');
            } else {
                btn.classList.remove('selected');
            }
        });
    }

    prefButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const prefType = this.dataset.pref;
            const prefVal = this.dataset.val;

            // Actualizar prefs
            currentPrefs[prefType] = prefVal;
            savePreferences(currentPrefs);
            applyPreferences(currentPrefs);
        });
    });

    document.getElementById('btn-reset-settings').addEventListener('click', () => {
        currentPrefs = { ...defaultPrefs };
        savePreferences(currentPrefs);
        applyPreferences(currentPrefs);
    });

    // 8. Lógica de Emociones y Formulario Original Integrado

    // Seleccion rapida de emociones con botones
    emotionCards.forEach(btn => {
        btn.addEventListener('click', function() {
            emotionCards.forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');

            // Mapear al select oculto viejo
            let moodVal = this.dataset.emotion;
            if (moodVal === 'nose') moodVal = 'regular';
            hiddenMood.value = moodVal;
        });
    });

    function resetEmotionsForm() {
        emotionInputArea.classList.remove('hidden');
        resultSection.classList.add('hidden');
        supportForm.reset();
        supportForm.classList.remove('hidden');
        emotionCards.forEach(b => b.classList.remove('selected'));
    }

    // Submit para niños (3-6) que no usan el form complejo
    btnKidsFinish.addEventListener('click', (e) => {
        e.preventDefault();
        finishEmotionCheck("El usuario es muy pequeño para escribir texto libre.");
    });

    // Submit del formulario original
    supportForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const mood = hiddenMood.value || 'regular';
        const energy = document.getElementById('energy').value || 'normal';
        const sleep = document.getElementById('sleep').value || 'regular';
        const stress = document.getElementById('stress').value || 'nada';
        const support = document.getElementById('support').value || 'mucho';
        const challenge = document.getElementById('challenge').value || 'otro';
        const message = document.getElementById('message').value || '';
        
        const prompt = generatePrompt(mood, energy, sleep, stress, support, challenge, message);
        finishEmotionCheck(prompt);
    });

    // Lumi Expressions
    const mainMessageInput = document.getElementById('message');
    const lumis = document.querySelectorAll('.lumi');

    if (mainMessageInput) {
        mainMessageInput.addEventListener('focus', () => {
            lumis.forEach(l => l.classList.add('listening'));
            lumis.forEach(l => l.classList.remove('empathy'));
        });
        mainMessageInput.addEventListener('blur', () => {
            lumis.forEach(l => l.classList.remove('listening'));
        });
    }

    // Lógica del Chat
    const chatInput = document.getElementById('chat-input');
    const btnSendChat = document.getElementById('btn-send-chat');
    const chatMessages = document.getElementById('chat-messages');

    function appendMessage(text, sender) {
        const bubble = document.createElement('div');
        bubble.classList.add('chat-bubble');
        bubble.classList.add(sender === 'user' ? 'user-bubble' : 'lumi-bubble');
        bubble.textContent = text;
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function processChatInput() {
        const text = chatInput.value.trim();
        if (!text) return;

        appendMessage(text, 'user');
        chatInput.value = '';

        // Simular respuesta de IA
        lumis.forEach(l => l.classList.add('empathy'));
        setTimeout(() => {
            appendMessage("Te entiendo perfectamente. Aquí estoy para escucharte. ¿Te gustaría intentar un ejercicio de respiración o contarme un poco más?", 'lumi');
            lumis.forEach(l => l.classList.remove('empathy'));
        }, 1500);
    }

    if (btnSendChat && chatInput) {
        btnSendChat.addEventListener('click', processChatInput);
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                processChatInput();
            }
        });
    }

    function finishEmotionCheck(promptText) {
        generatedPrompt.value = promptText;
        emotionInputArea.classList.add('hidden');
        resultSection.classList.remove('hidden');

        // Lumi shows empathy when generating result
        lumis.forEach(l => l.classList.add('empathy'));
        lumis.forEach(l => l.classList.remove('listening'));

        resultSection.scrollIntoView({ behavior: 'smooth' });
    }

    newRequestBtn.addEventListener('click', function() {
        lumis.forEach(l => l.classList.remove('empathy'));
        showScreen('dashboard');
    });

    // Función original de generación de prompt adaptada
    function generatePrompt(mood, energy, sleep, stress, support, challenge, message) {
        const moodMap = {
            'excelente': 'excelente', 'bien': 'bueno', 'regular': 'regular', 'mal': 'malo', 'terrible': 'terrible', 'enojado': 'enojado', 'miedo': 'asustado'
        };
        const energyMap = { 'alta': 'alta energía', 'normal': 'energía normal', 'baja': 'baja energía', 'agotado': 'agotamiento' };
        const sleepMap = { 'muy_bien': 'muy bien', 'bien': 'bien', 'regular': 'regular', 'mal': 'mal', 'poco': 'muy poco' };

        return `Contexto (Prototipo SAE v0.1):
Edad: ${appState.ageGroup}
Estado: ${moodMap[mood] || 'regular'}, Energía: ${energyMap[energy]}, Sueño: ${sleepMap[sleep]}
Mensaje: "${message}"`;
    }
});