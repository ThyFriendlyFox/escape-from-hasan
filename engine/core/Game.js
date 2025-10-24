import * as THREE from 'three';
import { Renderer } from './Renderer.js';
import { SceneManager } from './SceneManager.js';
import { Player } from './Player.js';
import { ThirdPersonCamera } from './ThirdPersonCamera.js';
import { InputManager } from './InputManager.js';
import { PhysicsEngine } from './PhysicsEngine.js';
import { StatsEngineClient } from '../../stats/StatsEngineClient.js';
import { Level } from '../../levels/Level.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.isRunning = false;
        this.isPaused = false;
        this.clock = new THREE.Clock();
        this.deltaTime = 0;
        this.fps = 60;
        this.frameCount = 0;
        this.lastFpsUpdate = 0;
        
        // Core systems
        this.renderer = null;
        this.sceneManager = null;
        this.player = null;
        this.camera = null;
        this.inputManager = null;
        this.physicsEngine = null;
        this.statsEngine = null;
        this.currentLevel = null;
    }
    
    async init() {
        console.log('Initializing game...');
        
        try {
            // Initialize renderer
            console.log('Creating renderer...');
            this.renderer = new Renderer(this.canvas);
            
            // Initialize scene manager
            console.log('Creating scene...');
            this.sceneManager = new SceneManager();
            
            // Initialize input manager
            console.log('Setting up input...');
            this.inputManager = new InputManager(this.canvas);
            
            // Initialize physics engine
            console.log('Creating physics engine...');
            this.physicsEngine = new PhysicsEngine();
            
            // Initialize stats engine (backend-style)
            console.log('Initializing stats engine...');
            this.statsEngine = new StatsEngineClient();
            await this.statsEngine.init();
            
            // Load level
            console.log('Loading level...');
            this.currentLevel = new Level('main');
            await this.currentLevel.load(this.sceneManager.scene);
            
            // Create player
            console.log('Creating player...');
            this.player = new Player(this.sceneManager.scene, this.statsEngine);
            await this.player.init();
            
            // Set up camera
            console.log('Setting up camera...');
            this.camera = new ThirdPersonCamera(
                this.player,
                this.canvas.clientWidth / this.canvas.clientHeight
            );
            
            // Register player with physics engine
            this.physicsEngine.registerPlayer(this.player);
            
            // Register level colliders with physics engine
            this.physicsEngine.registerLevel(this.currentLevel);
            
            console.log('Game initialized successfully');
        } catch (error) {
            console.error('Error during game initialization:', error);
            throw error;
        }
    }
    
    start() {
        this.isRunning = true;
        this.clock.start();
        this.animate();
        console.log('Game started - animation loop running');
        console.log('Canvas size:', this.canvas.width, 'x', this.canvas.height);
        console.log('Player position:', this.player.position);
        console.log('Camera position:', this.camera.camera.position);
    }
    
    pause() {
        this.isPaused = true;
        this.clock.stop();
    }
    
    resume() {
        this.isPaused = false;
        this.clock.start();
    }
    
    animate = () => {
        if (!this.isRunning) return;
        
        requestAnimationFrame(this.animate);
        
        if (this.isPaused) return;
        
        // Calculate delta time
        this.deltaTime = Math.min(this.clock.getDelta(), 0.1); // Cap at 100ms to prevent large jumps
        
        // Update FPS counter
        this.updateFPS();
        
        // Update game systems
        this.update(this.deltaTime);
        
        // Render
        this.render();
    }
    
    update(deltaTime) {
        // Update input
        const input = this.inputManager.getState();
        
        // Update camera first (to get rotation)
        if (this.camera) {
            this.camera.update(deltaTime, input);
        }
        
        // Update player with camera rotation
        if (this.player && this.camera) {
            const cameraRotation = this.camera.getHorizontalAngle();
            this.player.update(deltaTime, input, cameraRotation);
        }
        
        // Update physics
        if (this.physicsEngine) {
            this.physicsEngine.update(deltaTime);
        }
        
        // Update level
        if (this.currentLevel) {
            this.currentLevel.update(deltaTime);
        }
    }
    
    render() {
        if (this.renderer && this.sceneManager && this.camera) {
            this.renderer.render(this.sceneManager.scene, this.camera.camera);
        }
    }
    
    updateFPS() {
        this.frameCount++;
        const currentTime = performance.now();
        
        if (currentTime - this.lastFpsUpdate >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastFpsUpdate = currentTime;
        }
    }
    
    handleResize() {
        if (this.renderer) {
            this.renderer.handleResize();
        }
        
        if (this.camera) {
            this.camera.handleResize(
                this.canvas.clientWidth / this.canvas.clientHeight
            );
        }
    }
    
    destroy() {
        this.isRunning = false;
        
        if (this.player) this.player.destroy();
        if (this.renderer) this.renderer.destroy();
        if (this.inputManager) this.inputManager.destroy();
        if (this.statsEngine) this.statsEngine.destroy();
    }
}

