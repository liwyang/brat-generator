// Main application controller
class BratGenerator {
    constructor() {
        this.canvasRenderer = null;
        this.currentSettings = {
            text: 'BRAT',
            font: 'Arial Black',
            fontSize: 80,
            backgroundColor: '#D0FF00',
            size: '3000x3000'
        };
        
        this.init();
    }
    
    init() {
        this.canvasRenderer = new CanvasRenderer('preview-canvas');
        this.bindEvents();
        this.loadSettings();
        this.updatePreview();
    }
    
    bindEvents() {
        // Text input
        const textInput = document.getElementById('text-input');
        textInput.addEventListener('input', (e) => {
            this.currentSettings.text = e.target.value || 'BRAT';
            this.updatePreview();
        });
        
        // Font selection
        const fontSelect = document.getElementById('font-select');
        fontSelect.addEventListener('change', (e) => {
            this.currentSettings.font = e.target.value;
            this.updatePreview();
        });
        
        // Font size slider
        const fontSizeSlider = document.getElementById('font-size');
        const fontSizeValue = document.getElementById('font-size-value');
        fontSizeSlider.addEventListener('input', (e) => {
            const size = parseInt(e.target.value);
            this.currentSettings.fontSize = size;
            fontSizeValue.textContent = size + 'pt';
            this.updatePreview();
        });
        
        // Background color
        const bgColorInput = document.getElementById('bg-color');
        bgColorInput.addEventListener('input', (e) => {
            this.currentSettings.backgroundColor = e.target.value;
            this.updateColorPresets();
            this.updatePreview();
        });
        
        // Color presets
        document.querySelectorAll('.color-preset').forEach(preset => {
            preset.addEventListener('click', (e) => {
                const color = e.target.dataset.color;
                this.currentSettings.backgroundColor = color;
                bgColorInput.value = color;
                this.updateColorPresets();
                this.updatePreview();
            });
        });
        
        // Size selection
        const sizeSelect = document.getElementById('size-select');
        sizeSelect.addEventListener('change', (e) => {
            this.currentSettings.size = e.target.value;
            this.canvasRenderer.setSize(e.target.value);
        });
        
        // Download button
        const downloadBtn = document.getElementById('download-btn');
        downloadBtn.addEventListener('click', () => {
            this.downloadImage();
        });
        
        // Share button
        const shareBtn = document.querySelector('.share-btn');
        shareBtn.addEventListener('click', () => {
            this.shareImage();
        });
        
        // Window resize
        window.addEventListener('resize', () => {
            this.updatePreview();
        });
    }
    
    updatePreview() {
        this.canvasRenderer.updateSettings(this.currentSettings);
        this.saveSettings();
    }
    
    updateColorPresets() {
        document.querySelectorAll('.color-preset').forEach(preset => {
            preset.classList.toggle('active', preset.dataset.color === this.currentSettings.backgroundColor);
        });
    }
    
    downloadImage() {
        const format = 'png'; // Default format
        this.canvasRenderer.downloadImage(format);
        
        // Show success feedback
        const downloadBtn = document.getElementById('download-btn');
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = i18n.get('download') === 'Download' ? 'Downloaded!' : '已下载！';
        downloadBtn.style.background = '#28a745';
        
        setTimeout(() => {
            downloadBtn.textContent = originalText;
            downloadBtn.style.background = '#D0FF00';
        }, 2000);
    }
    
    shareImage() {
        const dataUrl = this.canvasRenderer.getDataURL();
        
        if (navigator.share) {
            // Use Web Share API if available
            fetch(dataUrl)
                .then(res => res.blob())
                .then(blob => {
                    const file = new File([blob], 'brat-generator.png', { type: 'image/png' });
                    return navigator.share({
                        title: 'Brat Generator',
                        text: 'Check out my Brat style image!',
                        files: [file]
                    });
                })
                .catch(err => {
                    console.log('Share failed:', err);
                    this.fallbackShare(dataUrl);
                });
        } else {
            this.fallbackShare(dataUrl);
        }
    }
    
    fallbackShare(dataUrl) {
        // Fallback: copy to clipboard or show modal
        const shareModal = document.createElement('div');
        shareModal.innerHTML = `
            <div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.8); display: flex; justify-content: center; align-items: center; z-index: 1000;">
                <div style="background: white; padding: 2rem; border-radius: 12px; max-width: 500px; text-align: center;">
                    <h3>${i18n.get('share')}</h3>
                    <p>Right-click and save the image to share it!</p>
                    <img src="${dataUrl}" style="max-width: 100%; margin: 1rem 0; border: 2px solid #ddd;">
                    <br>
                    <button onclick="this.parentElement.parentElement.remove()" style="padding: 0.5rem 1rem; background: #D0FF00; border: none; border-radius: 4px; cursor: pointer;">Close</button>
                </div>
            </div>
        `;
        document.body.appendChild(shareModal);
    }
    
    saveSettings() {
        localStorage.setItem('brat-generator-settings', JSON.stringify(this.currentSettings));
    }
    
    loadSettings() {
        const saved = localStorage.getItem('brat-generator-settings');
        if (saved) {
            try {
                const settings = JSON.parse(saved);
                this.currentSettings = { ...this.currentSettings, ...settings };
                this.updateUI();
            } catch (e) {
                console.log('Failed to load settings:', e);
            }
        }
    }
    
    updateUI() {
        // Update form elements with current settings
        document.getElementById('text-input').value = this.currentSettings.text;
        document.getElementById('font-select').value = this.currentSettings.font;
        document.getElementById('font-size').value = this.currentSettings.fontSize;
        document.getElementById('font-size-value').textContent = this.currentSettings.fontSize + 'pt';
        document.getElementById('bg-color').value = this.currentSettings.backgroundColor;
        document.getElementById('size-select').value = this.currentSettings.size;
        
        this.updateColorPresets();
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BratGenerator();
});