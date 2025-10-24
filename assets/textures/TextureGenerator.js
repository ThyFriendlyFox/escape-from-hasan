import * as THREE from 'three';

/**
 * Utility class for generating procedural textures
 * These textures are created at runtime to minimize file size
 */
export class TextureGenerator {
    /**
     * Creates a grass texture
     */
    static createGrassTexture(size = 512) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Base grass color
        ctx.fillStyle = '#4a7c3a';
        ctx.fillRect(0, 0, size, size);
        
        // Add variation
        for (let i = 0; i < 1000; i++) {
            const x = Math.random() * size;
            const y = Math.random() * size;
            const shade = Math.floor(Math.random() * 30);
            ctx.fillStyle = `rgb(${74 + shade}, ${124 + shade}, ${58 + shade})`;
            ctx.fillRect(x, y, 4, 4);
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        return texture;
    }
    
    /**
     * Creates a dirt texture
     */
    static createDirtTexture(size = 512) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Base dirt color
        ctx.fillStyle = '#8B7355';
        ctx.fillRect(0, 0, size, size);
        
        // Add rocks and variation
        for (let i = 0; i < 800; i++) {
            const x = Math.random() * size;
            const y = Math.random() * size;
            const shade = Math.floor(Math.random() * 40 - 20);
            ctx.fillStyle = `rgb(${139 + shade}, ${115 + shade}, ${85 + shade})`;
            ctx.fillRect(x, y, 3, 3);
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        return texture;
    }
    
    /**
     * Creates a bark texture for trees
     */
    static createBarkTexture(size = 256) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Base bark color
        ctx.fillStyle = '#4a3728';
        ctx.fillRect(0, 0, size, size);
        
        // Add vertical lines for bark texture
        ctx.strokeStyle = '#3a2718';
        ctx.lineWidth = 2;
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * size;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + Math.random() * 10 - 5, size);
            ctx.stroke();
        }
        
        // Add variation
        for (let i = 0; i < 100; i++) {
            const x = Math.random() * size;
            const y = Math.random() * size;
            ctx.fillStyle = `rgb(${Math.random() * 30 + 44}, ${Math.random() * 25 + 30}, ${Math.random() * 20 + 20})`;
            ctx.fillRect(x, y, 3, 3);
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        return texture;
    }
    
    /**
     * Creates a stone/brick texture
     */
    static createStoneTexture(size = 512, baseColor = 0xA0522D) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Extract RGB
        const r = (baseColor >> 16) & 0xff;
        const g = (baseColor >> 8) & 0xff;
        const b = baseColor & 0xff;
        
        // Base color
        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.fillRect(0, 0, size, size);
        
        // Add brick pattern
        ctx.strokeStyle = `rgb(${r * 0.7}, ${g * 0.7}, ${b * 0.7})`;
        ctx.lineWidth = 2;
        
        const brickHeight = size / 8;
        const brickWidth = size / 4;
        
        for (let y = 0; y < size; y += brickHeight) {
            // Horizontal lines
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(size, y);
            ctx.stroke();
            
            // Vertical lines (staggered)
            const offset = (Math.floor(y / brickHeight) % 2) * (brickWidth / 2);
            for (let x = offset; x < size; x += brickWidth) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + brickHeight);
                ctx.stroke();
            }
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        return texture;
    }
    
    /**
     * Creates a wood plank texture
     */
    static createWoodTexture(size = 512) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Base wood color
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(0, 0, size, size);
        
        // Add wood grain
        ctx.strokeStyle = '#6B3410';
        ctx.lineWidth = 1;
        for (let i = 0; i < 50; i++) {
            const y = Math.random() * size;
            ctx.beginPath();
            ctx.moveTo(0, y);
            
            // Create wavy grain lines
            for (let x = 0; x < size; x += 10) {
                ctx.lineTo(x, y + Math.sin(x * 0.1) * 3);
            }
            ctx.stroke();
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        return texture;
    }
    
    /**
     * Creates a water texture
     */
    static createWaterTexture(size = 512) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Base water color
        ctx.fillStyle = '#1E90FF';
        ctx.fillRect(0, 0, size, size);
        
        // Add waves
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 2;
        for (let i = 0; i < 30; i++) {
            const y = Math.random() * size;
            ctx.beginPath();
            ctx.moveTo(0, y);
            for (let x = 0; x < size; x += 5) {
                ctx.lineTo(x, y + Math.sin(x * 0.05 + i) * 5);
            }
            ctx.stroke();
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        return texture;
    }
    
    /**
     * Creates a metal texture
     */
    static createMetalTexture(size = 256) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        // Create gradient for metallic look
        const gradient = ctx.createLinearGradient(0, 0, size, size);
        gradient.addColorStop(0, '#808080');
        gradient.addColorStop(0.5, '#C0C0C0');
        gradient.addColorStop(1, '#808080');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, size, size);
        
        // Add scratches
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 100; i++) {
            const x1 = Math.random() * size;
            const y1 = Math.random() * size;
            const x2 = x1 + Math.random() * 50 - 25;
            const y2 = y1 + Math.random() * 50 - 25;
            
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.stroke();
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }
    
    /**
     * Creates a checkerboard texture (useful for debugging)
     */
    static createCheckerboardTexture(size = 256, color1 = '#ffffff', color2 = '#000000') {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        const squareSize = size / 8;
        
        for (let y = 0; y < 8; y++) {
            for (let x = 0; x < 8; x++) {
                ctx.fillStyle = (x + y) % 2 === 0 ? color1 : color2;
                ctx.fillRect(x * squareSize, y * squareSize, squareSize, squareSize);
            }
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        return texture;
    }
    
    /**
     * Creates a noise texture
     */
    static createNoiseTexture(size = 256) {
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        
        const imageData = ctx.createImageData(size, size);
        for (let i = 0; i < imageData.data.length; i += 4) {
            const value = Math.random() * 255;
            imageData.data[i] = value;     // R
            imageData.data[i + 1] = value; // G
            imageData.data[i + 2] = value; // B
            imageData.data[i + 3] = 255;   // A
        }
        ctx.putImageData(imageData, 0, 0);
        
        const texture = new THREE.CanvasTexture(canvas);
        return texture;
    }
}

