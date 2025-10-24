export class UI {
    constructor() {
        this.elements = {
            loadingScreen: document.getElementById('loading-screen'),
            loadingProgress: document.getElementById('loading-progress'),
            statHealth: document.getElementById('stat-health'),
            statStamina: document.getElementById('stat-stamina'),
            statSpeed: document.getElementById('stat-speed'),
            statPosition: document.getElementById('stat-position'),
            statFps: document.getElementById('stat-fps')
        };
    }
    
    updateLoadingProgress(percent) {
        if (this.elements.loadingProgress) {
            this.elements.loadingProgress.style.width = `${percent}%`;
        }
    }
    
    hideLoadingScreen() {
        if (this.elements.loadingScreen) {
            this.elements.loadingScreen.classList.add('hidden');
        }
    }
    
    showLoadingScreen() {
        if (this.elements.loadingScreen) {
            this.elements.loadingScreen.classList.remove('hidden');
        }
    }
    
    updateStats(stats) {
        if (this.elements.statHealth) {
            this.elements.statHealth.textContent = stats.health || 0;
        }
        
        if (this.elements.statStamina) {
            this.elements.statStamina.textContent = stats.stamina || 0;
        }
        
        if (this.elements.statSpeed) {
            this.elements.statSpeed.textContent = stats.speed || '0.0';
        }
        
        if (this.elements.statPosition) {
            this.elements.statPosition.textContent = stats.position || '0, 0, 0';
        }
    }
    
    updateFPS(fps) {
        if (this.elements.statFps) {
            this.elements.statFps.textContent = fps;
        }
    }
    
    showMessage(message, duration = 3000) {
        // Create temporary message element
        const messageEl = document.createElement('div');
        messageEl.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 20px 40px;
            border-radius: 10px;
            font-size: 18px;
            z-index: 10000;
            pointer-events: none;
        `;
        messageEl.textContent = message;
        document.body.appendChild(messageEl);
        
        setTimeout(() => {
            messageEl.remove();
        }, duration);
    }
    
    showNotification(title, message, type = 'info') {
        const notification = document.createElement('div');
        const colors = {
            info: '#2196F3',
            success: '#4CAF50',
            warning: '#FF9800',
            error: '#F44336'
        };
        
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            border-left: 4px solid ${colors[type]};
            min-width: 250px;
            max-width: 400px;
            z-index: 10000;
            pointer-events: none;
            animation: slideIn 0.3s ease-out;
        `;
        
        notification.innerHTML = `
            <div style="font-weight: bold; margin-bottom: 5px;">${title}</div>
            <div style="font-size: 14px; opacity: 0.9;">${message}</div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-in';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

