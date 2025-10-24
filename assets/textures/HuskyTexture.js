import * as THREE from 'three';

/**
 * Generate a Husky texture with transparency
 */
export class HuskyTexture {
    static create() {
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        
        // Start with transparent background
        ctx.clearRect(0, 0, 512, 512);
        
        // Create a husky face pattern
        // We'll make a stylized low-poly husky texture
        
        // Base - black/dark gray body
        ctx.fillStyle = 'rgba(40, 40, 40, 1)';
        ctx.fillRect(0, 0, 512, 512);
        
        // White facial markings (husky mask pattern)
        ctx.fillStyle = 'rgba(240, 240, 240, 1)';
        
        // White face mask
        ctx.beginPath();
        ctx.ellipse(256, 200, 120, 140, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // White chest/belly
        ctx.beginPath();
        ctx.ellipse(256, 450, 100, 60, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // White legs (front)
        ctx.fillRect(150, 350, 50, 150);
        ctx.fillRect(312, 350, 50, 150);
        
        // Black eye patches (husky characteristic)
        ctx.fillStyle = 'rgba(20, 20, 20, 1)';
        
        // Left eye patch
        ctx.beginPath();
        ctx.ellipse(210, 180, 35, 50, -0.3, 0, Math.PI * 2);
        ctx.fill();
        
        // Right eye patch
        ctx.beginPath();
        ctx.ellipse(302, 180, 35, 50, 0.3, 0, Math.PI * 2);
        ctx.fill();
        
        // Cyan/blue eyes
        ctx.fillStyle = 'rgba(0, 200, 255, 1)';
        ctx.beginPath();
        ctx.ellipse(210, 185, 12, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.ellipse(302, 185, 12, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Eye highlights
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.beginPath();
        ctx.arc(215, 180, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(307, 180, 4, 0, Math.PI * 2);
        ctx.fill();
        
        // Black nose
        ctx.fillStyle = 'rgba(0, 0, 0, 1)';
        ctx.beginPath();
        ctx.ellipse(256, 240, 15, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        
        // Add some fur texture detail
        ctx.strokeStyle = 'rgba(200, 200, 200, 0.3)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * 512;
            const y = Math.random() * 300 + 100;
            const length = Math.random() * 10 + 5;
            const angle = Math.random() * Math.PI * 2;
            
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
            ctx.stroke();
        }
        
        // Dark gray stripes on back/sides
        ctx.fillStyle = 'rgba(60, 60, 60, 0.6)';
        ctx.fillRect(50, 300, 100, 200);
        ctx.fillRect(362, 300, 100, 200);
        
        // Add shadow/depth
        const gradient = ctx.createRadialGradient(256, 350, 50, 256, 350, 200);
        gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.3)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 250, 512, 262);
        
        // Create Three.js texture
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        
        console.log('Husky texture generated');
        return texture;
    }
    
    static createSimplePattern() {
        // Alternative: simpler geometric pattern
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 256;
        const ctx = canvas.getContext('2d');
        
        // Black base
        ctx.fillStyle = '#282828';
        ctx.fillRect(0, 0, 256, 256);
        
        // White patterns
        ctx.fillStyle = '#f0f0f0';
        
        // Top half lighter (face/chest)
        ctx.fillRect(0, 0, 256, 128);
        
        // Dark mask areas
        ctx.fillStyle = '#181818';
        ctx.fillRect(0, 64, 80, 64);
        ctx.fillRect(176, 64, 80, 64);
        
        // Blue eyes
        ctx.fillStyle = '#00ccff';
        ctx.fillRect(60, 80, 20, 30);
        ctx.fillRect(176, 80, 20, 30);
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        
        return texture;
    }
}

