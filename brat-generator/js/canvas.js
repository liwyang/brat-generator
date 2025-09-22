class CanvasRenderer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.currentSettings = {
            text: 'BRAT',
            font: 'Arial Black',
            fontSize: 80,
            backgroundColor: '#D0FF00',
            width: 800,
            height: 800
        };
        
        this.init();
    }
    
    init() {
        this.setupCanvas();
        this.render();
    }
    
    setupCanvas() {
        // Set canvas size based on current settings
        this.canvas.width = this.currentSettings.width;
        this.canvas.height = this.currentSettings.height;
        
        // Set canvas display size (for responsive preview)
        const maxDisplayWidth = window.innerWidth * 0.6;
        const maxDisplayHeight = window.innerHeight * 0.7;
        
        const aspectRatio = this.currentSettings.width / this.currentSettings.height;
        let displayWidth = this.currentSettings.width;
        let displayHeight = this.currentSettings.height;
        
        if (displayWidth > maxDisplayWidth) {
            displayWidth = maxDisplayWidth;
            displayHeight = displayWidth / aspectRatio;
        }
        
        if (displayHeight > maxDisplayHeight) {
            displayHeight = maxDisplayHeight;
            displayWidth = displayHeight * aspectRatio;
        }
        
        this.canvas.style.width = displayWidth + 'px';
        this.canvas.style.height = displayHeight + 'px';
    }
    
    updateSettings(settings) {
        this.currentSettings = { ...this.currentSettings, ...settings };
        this.setupCanvas();
        this.render();
    }
    
    render() {
        const { width, height, backgroundColor, text, font, fontSize } = this.currentSettings;
        
        // Clear canvas and set background
        this.ctx.fillStyle = backgroundColor;
        this.ctx.fillRect(0, 0, width, height);
        
        // Set text properties
        this.ctx.fillStyle = '#000000'; // Always black text for Brat style
        this.ctx.font = `bold ${fontSize}px ${font}`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        // Handle multiline text
        const lines = text.split('\n').filter(line => line.trim() !== '');
        const lineHeight = fontSize * 1.2;
        const totalTextHeight = lines.length * lineHeight;
        const startY = (height - totalTextHeight) / 2 + (lineHeight / 2);
        
        // Draw text with shadow for better visibility
        this.ctx.save();
        this.ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        this.ctx.shadowBlur = 2;
        this.ctx.shadowOffsetX = 1;
        this.ctx.shadowOffsetY = 1;
        
        lines.forEach((line, index) => {
            const y = startY + (index * lineHeight);
            this.ctx.fillText(line.trim(), width / 2, y);
        });
        
        this.ctx.restore();
        
        // Add subtle border
        this.ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(0, 0, width, height);
    }
    
    downloadImage(format = 'png') {
        const link = document.createElement('a');
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `brat-generator-${timestamp}.${format}`;
        
        link.download = filename;
        link.href = this.canvas.toDataURL(`image/${format}`);
        link.click();
    }
    
    // Size presets
    setSize(preset) {
        const sizes = {
            '3000x3000': { width: 3000, height: 3000 },
            '1920x1080': { width: 1920, height: 1080 },
            'a4': { width: 2480, height: 3508 } // A4 at 300 DPI
        };
        
        if (sizes[preset]) {
            this.updateSettings(sizes[preset]);
        }
    }
    
    // Get current canvas data URL
    getDataURL() {
        return this.canvas.toDataURL();
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CanvasRenderer;
}