// Script to generate language-specific HTML pages
const fs = require('fs');
const path = require('path');

// Language configurations
const languages = {
    fr: {
        title: 'Générateur Brat',
        flag: '🇫🇷',
        name: 'Français',
        translations: {
            textInput: 'Texte',
            font: 'Police',
            fontSize: 'Taille de Police',
            backgroundColor: 'Couleur d\'Arrière-plan',
            size: 'Taille',
            download: 'Télécharger',
            share: 'Partager',
            copyright: '© 2024 Générateur Brat',
            albumCover: 'Pochette d\'Album (3000×3000)',
            socialBanner: 'Bannière Réseaux Sociaux (1920×1080)',
            poster: 'Affiche A4',
            textPlaceholder: 'Entrez votre texte ici...',
            downloadSuccess: 'Téléchargé!'
        }
    },
    de: {
        title: 'Brat Generator',
        flag: '🇩🇪',
        name: 'Deutsch',
        translations: {
            textInput: 'Text',
            font: 'Schriftart',
            fontSize: 'Schriftgröße',
            backgroundColor: 'Hintergrundfarbe',
            size: 'Größe',
            download: 'Herunterladen',
            share: 'Teilen',
            copyright: '© 2024 Brat Generator',
            albumCover: 'Album Cover (3000×3000)',
            socialBanner: 'Social Media Banner (1920×1080)',
            poster: 'A4 Poster',
            textPlaceholder: 'Gib deinen Text hier ein...',
            downloadSuccess: 'Heruntergeladen!'
        }
    },
    ja: {
        title: 'ブラットジェネレーター',
        flag: '🇯🇵',
        name: '日本語',
        translations: {
            textInput: 'テキスト',
            font: 'フォント',
            fontSize: 'フォントサイズ',
            backgroundColor: '背景色',
            size: 'サイズ',
            download: 'ダウンロード',
            share: '共有',
            copyright: '© 2024 ブラットジェネレーター',
            albumCover: 'アルバムカバー (3000×3000)',
            socialBanner: 'ソーシャルメディアバナー (1920×1080)',
            poster: 'A4ポスター',
            textPlaceholder: 'ここにテキストを入力...',
            downloadSuccess: 'ダウンロード完了！'
        }
    },
    ko: {
        title: '브랫 생성기',
        flag: '🇰🇷',
        name: '한국어',
        translations: {
            textInput: '텍스트',
            font: '글꼴',
            fontSize: '글꼴 크기',
            backgroundColor: '배경색',
            size: '크기',
            download: '다운로드',
            share: '공유',
            copyright: '© 2024 브랫 생성기',
            albumCover: '앨범 커버 (3000×3000)',
            socialBanner: '소셜 미디어 배너 (1920×1080)',
            poster: 'A4 포스터',
            textPlaceholder: '여기에 텍스트를 입력하세요...',
            downloadSuccess: '다운로드 완료!'
        }
    }
};

// Base HTML template
function generateHTML(lang, config) {
    return `<!DOCTYPE html>
<html lang="${lang}">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title data-i18n="title">${config.title}</title>
    <link rel="stylesheet" href="../../css/styles.css">
    <link rel="stylesheet" href="../../css/responsive.css">
    <link rel="stylesheet" href="../../css/lang-switcher.css">
    <!-- Language alternates for SEO -->
    <link rel="alternate" hreflang="en" href="/lang/en/">
    <link rel="alternate" hreflang="zh" href="/lang/zh/">
    <link rel="alternate" hreflang="es" href="/lang/es/">
    <link rel="alternate" hreflang="fr" href="/lang/fr/">
    <link rel="alternate" hreflang="de" href="/lang/de/">
    <link rel="alternate" hreflang="ja" href="/lang/ja/">
    <link rel="alternate" hreflang="ko" href="/lang/ko/">
    <link rel="alternate" hreflang="x-default" href="/lang/en/">
</head>
<body>
    <div class="container">
        <!-- Header with enhanced language switcher -->
        <header class="header">
            <h1 class="logo" data-i18n="title">${config.title}</h1>
            <nav class="language-nav">
                <div class="current-language">
                    <span class="flag">${config.flag}</span>
                    <span class="name">${config.name}</span>
                    <span class="dropdown-arrow">▼</span>
                </div>
                <div class="language-dropdown">
                    <a href="/lang/en/" class="lang-option" data-lang="en">
                        <span class="flag">🇺🇸</span>
                        <span class="name">English</span>
                    </a>
                    <a href="/lang/zh/" class="lang-option" data-lang="zh">
                        <span class="flag">🇨🇳</span>
                        <span class="name">中文</span>
                    </a>
                    <a href="/lang/es/" class="lang-option" data-lang="es">
                        <span class="flag">🇪🇸</span>
                        <span class="name">Español</span>
                    </a>
                    <a href="/lang/fr/" class="lang-option" data-lang="fr">
                        <span class="flag">🇫🇷</span>
                        <span class="name">Français</span>
                    </a>
                    <a href="/lang/de/" class="lang-option" data-lang="de">
                        <span class="flag">🇩🇪</span>
                        <span class="name">Deutsch</span>
                    </a>
                    <a href="/lang/ja/" class="lang-option" data-lang="ja">
                        <span class="flag">🇯🇵</span>
                        <span class="name">日本語</span>
                    </a>
                    <a href="/lang/ko/" class="lang-option" data-lang="ko">
                        <span class="flag">🇰🇷</span>
                        <span class="name">한국어</span>
                    </a>
                </div>
            </nav>
        </header>

        <!-- Main content -->
        <main class="main">
            <!-- Control Panel -->
            <aside class="control-panel">
                <div class="control-group">
                    <label for="text-input" data-i18n="textInput">${config.translations.textInput}</label>
                    <textarea id="text-input" data-i18n="textPlaceholder" placeholder="${config.translations.textPlaceholder}" rows="3"></textarea>
                </div>

                <div class="control-group">
                    <label for="font-select" data-i18n="font">${config.translations.font}</label>
                    <select id="font-select">
                        <option value="Arial Black">Arial Black</option>
                        <option value="Helvetica">Helvetica Bold</option>
                        <option value="Impact">Impact</option>
                        <option value="Futura">Futura Bold</option>
                    </select>
                </div>

                <div class="control-group">
                    <label for="font-size" data-i18n="fontSize">${config.translations.fontSize}</label>
                    <input type="range" id="font-size" min="20" max="200" value="80">
                    <span id="font-size-value">80pt</span>
                </div>

                <div class="control-group">
                    <label for="bg-color" data-i18n="backgroundColor">${config.translations.backgroundColor}</label>
                    <div class="color-controls">
                        <input type="color" id="bg-color" value="#D0FF00">
                        <div class="preset-colors">
                            <button class="color-preset active" data-color="#D0FF00" style="background: #D0FF00;"></button>
                            <button class="color-preset" data-color="#FF1493" style="background: #FF1493;"></button>
                            <button class="color-preset" data-color="#00BFFF" style="background: #00BFFF;"></button>
                            <button class="color-preset" data-color="#FF0000" style="background: #FF0000;"></button>
                            <button class="color-preset" data-color="#FFFFFF" style="background: #FFFFFF;"></button>
                        </div>
                    </div>
                </div>

                <div class="control-group">
                    <label for="size-select" data-i18n="size">${config.translations.size}</label>
                    <select id="size-select">
                        <option value="3000x3000" data-i18n="albumCover">${config.translations.albumCover}</option>
                        <option value="1920x1080" data-i18n="socialBanner">${config.translations.socialBanner}</option>
                        <option value="a4" data-i18n="poster">${config.translations.poster}</option>
                    </select>
                </div>

                <button id="download-btn" class="download-btn" data-i18n="download">${config.translations.download}</button>
            </aside>

            <!-- Preview Area -->
            <section class="preview-area">
                <canvas id="preview-canvas"></canvas>
            </section>
        </main>

        <!-- Footer -->
        <footer class="footer">
            <p data-i18n="copyright">${config.translations.copyright}</p>
            <div class="share-buttons">
                <button class="share-btn" data-i18n="share">${config.translations.share}</button>
            </div>
        </footer>
    </div>

    <!-- Scripts -->
    <script src="../../js/i18n-enhanced.js"></script>
    <script src="../../js/canvas.js"></script>
    <script src="../../js/app-enhanced.js"></script>
    <script>
        // Initialize with current language
        document.addEventListener('DOMContentLoaded', () => {
            enhancedI18n.updatePageLanguage('${lang}');
        });
    </script>
</body>
</html>`;
}

// Create language pages
function generateLanguagePages() {
    console.log('Generating language pages...');
    
    Object.entries(languages).forEach(([lang, config]) => {
        const langDir = path.join(__dirname, '..', 'lang', lang);
        const html = generateHTML(lang, config);
        
        // Create directory if it doesn't exist
        if (!fs.existsSync(langDir)) {
            fs.mkdirSync(langDir, { recursive: true });
        }
        
        // Write HTML file
        const filePath = path.join(langDir, 'index.html');
        fs.writeFileSync(filePath, html);
        
        console.log(`✓ Generated ${lang.toUpperCase()} page: ${filePath}`);
    });
    
    console.log('\n✅ All language pages generated successfully!');
    console.log('\nAvailable languages:');
    Object.entries(languages).forEach(([lang, config]) => {
        console.log(`  ${config.flag} ${config.name} (${lang.toUpperCase()}) - /lang/${lang}/`);
    });
}

// Run the generator
if (require.main === module) {
    generateLanguagePages();
}

module.exports = { generateLanguagePages, languages };