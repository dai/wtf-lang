document.addEventListener('DOMContentLoaded', () => {
    const codeInput = document.getElementById('code-input');
    const detectBtn = document.getElementById('detect-btn');
    const resultEl = document.getElementById('result');
    const langJaBtn = document.getElementById('lang-ja');
    const langEnBtn = document.getElementById('lang-en');

    const translations = {
        ja: {
            title: "コード言語判定ツール",
            h1: "コード言語判定ツール",
            description: "下のボックスにコードを貼り付けて「判定」ボタンをクリックしてください。",
            placeholder: "ここにコードを入力...",
            detectButton: "判定",
            resultTitle: "判定結果",
            detected: "検出された言語:",
            notDetected: "言語を検出できませんでした。",
            emptyCode: "まずコードを入力してください。"
        },
        en: {
            title: "Code Language Detector",
            h1: "Code Language Detector",
            description: "Paste your code in the box below and click the 'Detect' button.",
            placeholder: "Enter your code here...",
            detectButton: "Detect",
            resultTitle: "Detection Result",
            detected: "Detected language:",
            notDetected: "Could not detect the language.",
            emptyCode: "Please enter some code first."
        }
    };

    let currentLang = localStorage.getItem('lang') || 'ja';

    const setLanguage = (lang) => {
        if (!['ja', 'en'].includes(lang)) return;

        currentLang = lang;
        localStorage.setItem('lang', lang);

        document.documentElement.lang = lang;
        document.title = translations[lang].title;

        document.querySelector('h1').textContent = translations[lang].h1;
        document.querySelector('main p').textContent = translations[lang].description;
        codeInput.placeholder = translations[lang].placeholder;
        detectBtn.textContent = translations[lang].detectButton;
        document.querySelector('#result-container h2').textContent = translations[lang].resultTitle;

        // Clear previous result on lang switch
        resultEl.textContent = '';
    };

    langJaBtn.addEventListener('click', () => setLanguage('ja'));
    langEnBtn.addEventListener('click', () => setLanguage('en'));

    detectBtn.addEventListener('click', () => {
        const code = codeInput.value.trim();
        if (code === '') {
            resultEl.textContent = translations[currentLang].emptyCode;
            return;
        }

        // Heuristic for Svelte: check for <script>, "export let", and {template_syntax}
        const isSvelte =
            /<script.*>[\s\S]*?export\s+let[\s\S]*?<\/script>/.test(code) &&
            /\{[#a-zA-Z_][^{}]*\}/.test(code);

        if (isSvelte) {
            resultEl.textContent = `${translations[currentLang].detected} svelte`;
            return;
        }

        const detectedLanguage = hljs.highlightAuto(code);

        if (detectedLanguage.language) {
            resultEl.textContent = `${translations[currentLang].detected} ${detectedLanguage.language}`;
        } else {
            resultEl.textContent = translations[currentLang].notDetected;
        }
    });

    // Set initial language on load
    setLanguage(currentLang);
});