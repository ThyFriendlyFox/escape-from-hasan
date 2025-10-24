import * as THREE from 'three';

export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        
        // Create WebGL renderer with optimizations for low-power devices
        this.renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: false, // Disabled for performance
            powerPreference: 'high-performance',
            stencil: false,
            depth: true
        });
        
        // Set pixel ratio (limit to 1.5 for performance on high-DPI displays)
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        
        // Set size
        this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
        
        // Enable shadows (with optimizations)
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        // Set tone mapping for better colors
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.0;
        
        // Output encoding
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        
        console.log('Renderer initialized');
    }
    
    render(scene, camera) {
        this.renderer.render(scene, camera);
    }
    
    handleResize() {
        const width = this.canvas.clientWidth;
        const height = this.canvas.clientHeight;
        this.renderer.setSize(width, height);
    }
    
    destroy() {
        this.renderer.dispose();
    }
}

