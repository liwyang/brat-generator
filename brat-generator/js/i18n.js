// Internationalization system
class I18n {
    constructor() {
        this.currentLang = this.detectLanguage();
        this.translations = {
            en: {
                title: "Brat Generator",
                textInput: "Text",
                font: "Font",
                fontSize: "Font Size",
                backgroundColor: "Background Color",
                size: "Size",
                download: "Download",
                share: "Share",
                copyright: "© 2024 Brat Generator",
                albumCover: "Album Cover (3000×3000)",
                socialBanner: "Social Banner (1920×1080)",
                poster: "A4 Poster"
            },
            zh: {
                title: "Brat 生成器",
                textInput: "文字",
                font: "字体",
                fontSize: "字体大小",
                backgroundColor: "背景颜色",
                size: "尺寸",
                download: "下载",
                share: "分享",
                copyright: "© 2024 Brat 生成器",
                albumCover: "专辑封面 (3000×3000)",
                socialBanner: "社交媒体横幅 (1920×1080)",
                poster: "A4 海报"
            }
        };
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.updateUI();
    }
    
    detectLanguage() {
        // Check if user has previously selected a language
        const savedLang = localStorage.getItem('brat-generator-lang');
        if (savedLang && this.translations[savedLang]) {
            return savedLang;
        }
        
        // Detect browser language
        const browserLang = navigator.language || navigator.userLanguage;
        const langCode = browserLang.split('-')[0].toLowerCase();
        
        // Default to English if language not supported
        return this.translations[langCode] ? langCode : 'en';
    }
    
    bindEvents() {
        // Language toggle buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.dataset.lang;
                this.setLanguage(lang);
            });
        });
    }
    
    setLanguage(lang) {
        if (!this.translations[lang]) return;
        
        this.currentLang = lang;
        localStorage.setItem('brat-generator-lang', lang);
        
        // Update active button
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });
        
        this.updateUI();
    }
    
    updateUI() {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.dataset.i18n;
            const translation = this.get(key);
            
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });
        
        // Update document language
        document.documentElement.lang = this.currentLang;
        
        // Update select options
        this.updateSelectOptions();
    }
    
    updateSelectOptions() {
        // Update size select options
        const sizeSelect = document.getElementById('size-select');
        if (sizeSelect) {
            const options = sizeSelect.querySelectorAll('option');
            options.forEach(option => {
                const key = option.dataset.i18n;
                if (key) {
                    option.textContent = this.get(key);
                }
            });
        }
    }
    
    get(key) {
        return this.translations[this.currentLang][key] || key;
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
}

// Initialize i18n system
const i18n = new I18n();