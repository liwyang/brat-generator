# Brat Generator

A minimalist web application for creating Brat-style album covers inspired by Charli XCX's iconic aesthetic.

## 🌍 Multi-Language Support

The application now supports **7 languages** with dedicated sub-pages for each language:

- 🇺🇸 **English** - `/lang/en/`
- 🇨🇳 **中文** (Chinese) - `/lang/zh/`
- 🇪🇸 **Español** (Spanish) - `/lang/es/`
- 🇫🇷 **Français** (French) - `/lang/fr/`
- 🇩🇪 **Deutsch** (German) - `/lang/de/`
- 🇯🇵 **日本語** (Japanese) - `/lang/ja/`
- 🇰🇷 **한국어** (Korean) - `/lang/ko/`

### Language Features
- **Auto-detection**: Automatically detects browser language and redirects
- **Persistent preference**: Remembers user's language choice
- **SEO optimized**: Proper hreflang tags for search engines
- **Responsive dropdown**: Mobile-friendly language switcher
- **Flag indicators**: Visual language identification

## 🚀 Quick Start

1. **Open the application**: Navigate to the root directory - you'll be automatically redirected to your language
2. **Or choose directly**: Go to `/lang/[language-code]/` (e.g., `/lang/en/` for English)
3. **Create your design**: Enter text, customize fonts/colors/sizes
4. **Download**: Click download to save your Brat-style image

## 📁 File Structure

```
brat-generator/
├── index.html                    # Language selection gateway
├── lang/                        # Language-specific pages
│   ├── en/index.html           # English version
│   ├── zh/index.html           # Chinese version
│   ├── es/index.html           # Spanish version
│   ├── fr/index.html           # French version
│   ├── de/index.html           # German version
│   ├── ja/index.html           # Japanese version
│   └── ko/index.html           # Korean version
├── css/
│   ├── styles.css              # Main styles
│   ├── responsive.css          # Mobile adaptations
│   └── lang-switcher.css       # Language switcher styles
├── js/
│   ├── i18n-enhanced.js        # Enhanced internationalization
│   ├── canvas.js               # Canvas rendering system
│   ├── app-enhanced.js         # Enhanced application logic
│   └── app.js                  # Legacy app (deprecated)
└── scripts/
    └── generate-lang-pages.js  # Language page generator
```

## 🎯 Core Features

### Design Features
- **Real-time Preview**: See changes instantly as you type
- **Text Input**: Support for any text including emojis
- **Font Options**: Multiple bold fonts (Arial Black, Helvetica, Impact, Futura)
- **Color Selection**: Preset colors + custom color picker
- **Size Presets**: Album cover, social banner, A4 poster
- **High-Quality Export**: PNG/JPG download with timestamp

### Language Features
- **Smart Detection**: Automatic browser language detection
- **Manual Selection**: Dropdown language switcher with flags
- **SEO Ready**: Proper hreflang implementation
- **Mobile Optimized**: Touch-friendly language selector
- **Persistent Storage**: Remembers language preference

### Technical Features
- **Responsive Design**: Works on all devices
- **Cross-browser**: Compatible with modern browsers
- **Performance**: Optimized canvas rendering
- **Accessibility**: WCAG compliant language switcher

## 🌐 Language Switching System

### How It Works
1. **Auto-detection**: Browser language is detected on first visit
2. **Redirection**: User is redirected to appropriate language page
3. **Manual override**: User can change language via dropdown
4. **Persistence**: Language choice is saved in localStorage

### Language URLs
Access specific languages directly:
- English: `/lang/en/`
- Chinese: `/lang/zh/`
- Spanish: `/lang/es/`
- French: `/lang/fr/`
- German: `/lang/de/`
- Japanese: `/lang/ja/`
- Korean: `/lang/ko/`

## 🛠️ Technical Implementation

### Architecture
- **Frontend**: Pure HTML5, CSS3, JavaScript (ES6+)
- **Canvas Rendering**: HTML5 Canvas for high-quality image generation
- **Internationalization**: Enhanced i18n system with 7 languages
- **Responsive Design**: Mobile-first CSS approach

### Key Components

#### Enhanced Internationalization (`js/i18n-enhanced.js`)
- Supports 7 languages with full translations
- Auto-detection of browser language
- Persistent language preference storage
- SEO-friendly hreflang implementation

#### Language Switcher (`css/lang-switcher.css`)
- Dropdown language selector with flags
- Mobile-optimized with slide-up animation
- Keyboard accessible
- Touch-friendly design

#### Canvas Rendering (`js/canvas.js`)
- Real-time text rendering with line breaks
- High-resolution export capabilities
- Responsive preview scaling
- Shadow effects for text visibility

## 🎨 Customization

### Adding New Languages
1. Add translations to `js/i18n-enhanced.js`
2. Run the language generator: `node scripts/generate-lang-pages.js`
3. Update the language selection page

### Modifying Colors/Fonts
- Edit presets in the language-specific HTML files
- Update CSS variables in `styles.css`

## 📱 Mobile Optimization

- **Touch-friendly**: 44px minimum touch targets
- **Responsive scaling**: Canvas adapts to screen size
- **Mobile navigation**: Slide-up language selector
- **Landscape support**: Optimized for all orientations

## 🔧 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deployment

### Local Development
1. Serve the files using a local web server:
   ```bash
   python3 -m http.server 8080
   ```
2. Open `http://localhost:8080` in your browser

### Production Deployment
Deploy to any static hosting service:
- GitHub Pages
- Netlify
- Vercel
- Apache/Nginx

## 📊 Performance

- **Optimized Canvas**: Efficient real-time rendering
- **Minimal DOM**: Reduced reflows and repaints
- **Lazy Loading**: Language resources loaded on demand
- **Compressed Assets**: CSS/JS minification recommended

## 🔒 Privacy

- **No tracking**: No analytics or tracking code
- **Local storage**: Language preference stored locally only
- **No external requests**: All assets are self-contained

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test across different languages
5. Submit a pull request

## 🆘 Support

For issues or questions:
1. Check the test.html file for component functionality
2. Verify language-specific pages load correctly
3. Test the language switching functionality
4. Check browser console for errors