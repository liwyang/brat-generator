// Enhanced Internationalization system with more languages
class EnhancedI18n {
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
                poster: "A4 Poster",
                language: "Language",
                textPlaceholder: "Enter your text here...",
                downloadSuccess: "Downloaded!",
                shareTitle: "Brat Generator",
                shareText: "Check out my Brat style image!",
                close: "Close",
                rightClickSave: "Right-click and save the image to share it!"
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
                poster: "A4 海报",
                language: "语言",
                textPlaceholder: "在此输入文字...",
                downloadSuccess: "已下载！",
                shareTitle: "Brat 生成器",
                shareText: "看看我的Brat风格图片！",
                close: "关闭",
                rightClickSave: "右键点击图片并保存以分享！"
            },
            es: {
                title: "Generador Brat",
                textInput: "Texto",
                font: "Fuente",
                fontSize: "Tamaño de Fuente",
                backgroundColor: "Color de Fondo",
                size: "Tamaño",
                download: "Descargar",
                share: "Compartir",
                copyright: "© 2024 Generador Brat",
                albumCover: "Portada de Álbum (3000×3000)",
                socialBanner: "Banner de Redes Sociales (1920×1080)",
                poster: "Cartel A4",
                language: "Idioma",
                textPlaceholder: "Ingresa tu texto aquí...",
                downloadSuccess: "¡Descargado!",
                shareTitle: "Generador Brat",
                shareText: "¡Mira mi imagen estilo Brat!",
                close: "Cerrar",
                rightClickSave: "¡Haz clic derecho y guarda la imagen para compartirla!"
            },
            fr: {
                title: "Générateur Brat",
                textInput: "Texte",
                font: "Police",
                fontSize: "Taille de Police",
                backgroundColor: "Couleur d'Arrière-plan",
                size: "Taille",
                download: "Télécharger",
                share: "Partager",
                copyright: "© 2024 Générateur Brat",
                albumCover: "Pochette d'Album (3000×3000)",
                socialBanner: "Bannière Réseaux Sociaux (1920×1080)",
                poster: "Affiche A4",
                language: "Langue",
                textPlaceholder: "Entrez votre texte ici...",
                downloadSuccess: "Téléchargé!",
                shareTitle: "Générateur Brat",
                shareText: "Regardez mon image style Brat!",
                close: "Fermer",
                rightClickSave: "Faites clic droit et enregistrez l'image pour la partager!"
            },
            de: {
                title: "Brat Generator",
                textInput: "Text",
                font: "Schriftart",
                fontSize: "Schriftgröße",
                backgroundColor: "Hintergrundfarbe",
                size: "Größe",
                download: "Herunterladen",
                share: "Teilen",
                copyright: "© 2024 Brat Generator",
                albumCover: "Album Cover (3000×3000)",
                socialBanner: "Social Media Banner (1920×1080)",
                poster: "A4 Poster",
                language: "Sprache",
                textPlaceholder: "Gib deinen Text hier ein...",
                downloadSuccess: "Heruntergeladen!",
                shareTitle: "Brat Generator",
                shareText: "Schau dir mein Brat-Stil Bild an!",
                close: "Schließen",
                rightClickSave: "Klicke rechts und speichere das Bild, um es zu teilen!"
            },
            ja: {
                title: "ブラットジェネレーター",
                textInput: "テキスト",
                font: "フォント",
                fontSize: "フォントサイズ",
                backgroundColor: "背景色",
                size: "サイズ",
                download: "ダウンロード",
                share: "共有",
                copyright: "© 2024 ブラットジェネレーター",
                albumCover: "アルバムカバー (3000×3000)",
                socialBanner: "ソーシャルメディアバナー (1920×1080)",
                poster: "A4ポスター",
                language: "言語",
                textPlaceholder: "ここにテキストを入力...",
                downloadSuccess: "ダウンロード完了！",
                shareTitle: "ブラットジェネレーター",
                shareText: "私のブラットスタイル画像を見てください！",
                close: "閉じる",
                rightClickSave: "右クリックして画像を保存して共有してください！"
            },
            ko: {
                title: "브랫 생성기",
                textInput: "텍스트",
                font: "글꼴",
                fontSize: "글꼴 크기",
                backgroundColor: "배경색",
                size: "크기",
                download: "다운로드",
                share: "공유",
                copyright: "© 2024 브랫 생성기",
                albumCover: "앨범 커버 (3000×3000)",
                socialBanner: "소셜 미디어 배너 (1920×1080)",
                poster: "A4 포스터",
                language: "언어",
                textPlaceholder: "여기에 텍스트를 입력하세요...",
                downloadSuccess: "다운로드 완료!",
                shareTitle: "브랫 생성기",
                shareText: "내 브랫 스타일 이미지를 확인하세요!",
                close: "닫기",
                rightClickSave: "마우스 오른쪽 버튼을 클릭하고 이미지를 저장하여 공유하세요!"
            }
        };
        
        // Language metadata
        this.languageInfo = {
            en: { name: 'English', flag: '🇺🇸', url: '/lang/en/' },
            zh: { name: '中文', flag: '🇨🇳', url: '/lang/zh/' },
            es: { name: 'Español', flag: '🇪🇸', url: '/lang/es/' },
            fr: { name: 'Français', flag: '🇫🇷', url: '/lang/fr/' },
            de: { name: 'Deutsch', flag: '🇩🇪', url: '/lang/de/' },
            ja: { name: '日本語', flag: '🇯🇵', url: '/lang/ja/' },
            ko: { name: '한국어', flag: '🇰🇷', url: '/lang/ko/' }
        };
    }
    
    detectLanguage() {
        // Check URL path first
        const path = window.location.pathname;
        const pathLang = path.match(/\/lang\/([a-z]{2})\//);
        if (pathLang && this.translations[pathLang[1]]) {
            return pathLang[1];
        }
        
        // If we're on the root page (/) or index.html, default to English
        if (path === '/' || path.endsWith('/index.html') || path === '') {
            return 'en';
        }
        
        // Check localStorage
        const savedLang = localStorage.getItem('brat-generator-lang');
        if (savedLang && this.translations[savedLang]) {
            return savedLang;
        }
        
        // Detect browser language
        const browserLang = navigator.language || navigator.userLanguage;
        const langCode = browserLang.split('-')[0].toLowerCase();
        
        return this.translations[langCode] ? langCode : 'en';
    }
    
    getAvailableLanguages() {
        return Object.keys(this.translations);
    }
    
    getLanguageInfo(lang) {
        return this.languageInfo[lang] || this.languageInfo['en'];
    }
    
    get(key) {
        return this.translations[this.currentLang][key] || key;
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
    
    // Create language switcher HTML
    createLanguageSwitcher(currentLang) {
        const languages = this.getAvailableLanguages();
        let html = '<div class="language-switcher">';
        
        languages.forEach(lang => {
            const info = this.getLanguageInfo(lang);
            const isActive = lang === currentLang;
            html += `
                <a href="${info.url}" class="lang-link ${isActive ? 'active' : ''}" data-lang="${lang}">
                    <span class="flag">${info.flag}</span>
                    <span class="name">${info.name}</span>
                </a>
            `;
        });
        
        html += '</div>';
        return html;
    }
    
    // Update page language
    updatePageLanguage(lang) {
        if (!this.translations[lang]) return;
        
        this.currentLang = lang;
        localStorage.setItem('brat-generator-lang', lang);
        
        // Update document language
        document.documentElement.lang = lang;
        
        // Update all translatable elements
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.dataset.i18n;
            const translation = this.get(key);
            
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translation;
            } else {
                element.textContent = translation;
            }
        });
        
        // Update select options
        this.updateSelectOptions();
        
        // Update page title
        document.title = this.get('title');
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
}

// Global instance
const enhancedI18n = new EnhancedI18n();