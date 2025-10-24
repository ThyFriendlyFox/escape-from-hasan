/**
 * Game Configuration
 * Central place for all game settings and constants
 */

export const GameConfig = {
    // Player settings
    player: {
        moveSpeed: 5.0,
        sprintMultiplier: 1.8,
        jumpForce: 8.0,
        
        health: {
            max: 100,
            initial: 100
        },
        
        stamina: {
            max: 100,
            initial: 100,
            regenRate: 10,    // per second
            drainRate: 20     // per second when sprinting
        },
        
        // Player character dimensions (for collision)
        dimensions: {
            width: 0.8,
            height: 2.0,
            depth: 0.8
        },
        
        // Spawn position
        spawnPosition: {
            x: 0,
            y: 2,
            z: 0
        }
    },
    
    // Camera settings
    camera: {
        fov: 75,
        near: 0.1,
        far: 1000,
        
        distance: 5,
        height: 3,
        smoothing: 0.1,
        
        mouseSensitivity: 0.002,
        
        verticalAngle: {
            min: -Math.PI / 3,  // -60 degrees
            max: Math.PI / 3,   // 60 degrees
            initial: 0.3
        }
    },
    
    // Physics settings
    physics: {
        gravity: -20.0,
        groundCheckDistance: 1.2,
        deltaTimeCap: 0.1  // Maximum delta time to prevent large jumps
    },
    
    // Rendering settings
    rendering: {
        antialias: false,          // Disabled for performance
        powerPreference: 'high-performance',
        pixelRatioMax: 1.5,        // Cap for high-DPI displays
        
        shadows: {
            enabled: true,
            type: 'PCFSoft',       // PCFSoftShadowMap
            mapSize: 1024          // Lower = better performance
        },
        
        toneMapping: {
            type: 'ACESFilmic',
            exposure: 1.0
        }
    },
    
    // Scene settings
    scene: {
        backgroundColor: 0x87CEEB,  // Sky blue
        
        fog: {
            enabled: true,
            color: 0x87CEEB,
            near: 50,
            far: 200
        },
        
        lighting: {
            ambient: {
                color: 0xffffff,
                intensity: 0.5
            },
            
            directional: {
                color: 0xffffff,
                intensity: 0.8,
                position: { x: 50, y: 100, z: 50 },
                
                shadow: {
                    camera: {
                        near: 0.5,
                        far: 300,
                        left: -50,
                        right: 50,
                        top: 50,
                        bottom: -50
                    }
                }
            },
            
            hemisphere: {
                skyColor: 0x87CEEB,
                groundColor: 0x545454,
                intensity: 0.4
            }
        }
    },
    
    // Level settings
    level: {
        groundSize: 200,
        
        // Tree placement
        trees: {
            count: 8,
            positions: [
                { x: 10, z: 10 },
                { x: -15, z: 8 },
                { x: 20, z: -12 },
                { x: -10, z: -15 },
                { x: 15, z: 20 },
                { x: -20, z: -20 },
                { x: 25, z: 5 },
                { x: -25, z: 15 }
            ]
        },
        
        // Rock placement
        rocks: {
            count: 4,
            positions: [
                { x: 5, z: -8 },
                { x: -8, z: 12 },
                { x: 18, z: 15 },
                { x: -12, z: -10 }
            ]
        },
        
        // Building placement
        buildings: {
            count: 4,
            definitions: [
                { x: 30, z: 0, width: 5, height: 6, depth: 5, color: 0xA0522D },
                { x: -30, z: 10, width: 4, height: 4, depth: 8, color: 0x8B4513 },
                { x: 0, z: 30, width: 10, height: 3, depth: 2, color: 0x696969 },
                { x: 20, z: -25, width: 6, height: 5, depth: 6, color: 0x8B7355 }
            ]
        }
    },
    
    // UI settings
    ui: {
        statsUpdateInterval: 100,  // ms
        fpsUpdateInterval: 1000,   // ms
        
        loadingScreen: {
            fadeOutDelay: 500      // ms
        },
        
        notification: {
            duration: 3000,        // ms
            position: 'top-right'
        }
    },
    
    // Performance settings
    performance: {
        targetFPS: 60,
        
        // LOD (Level of Detail) distances
        lod: {
            high: 50,
            medium: 100,
            low: 150
        }
    },
    
    // Input settings
    input: {
        keyBindings: {
            forward: 'KeyW',
            backward: 'KeyS',
            left: 'KeyA',
            right: 'KeyD',
            jump: 'Space',
            sprint: ['ShiftLeft', 'ShiftRight']
        }
    },
    
    // Debug settings
    debug: {
        enabled: false,
        showFPS: true,
        showPosition: true,
        showColliders: false,
        logPerformance: false
    }
};

// Preset configurations for different performance levels
export const PerformancePresets = {
    ultra: {
        shadows: true,
        shadowMapSize: 2048,
        pixelRatio: 2.0,
        antialias: true
    },
    
    high: {
        shadows: true,
        shadowMapSize: 1024,
        pixelRatio: 1.5,
        antialias: false
    },
    
    medium: {
        shadows: true,
        shadowMapSize: 512,
        pixelRatio: 1.0,
        antialias: false
    },
    
    low: {
        shadows: false,
        shadowMapSize: 256,
        pixelRatio: 1.0,
        antialias: false
    }
};

// Apply a performance preset
export function applyPerformancePreset(preset) {
    const settings = PerformancePresets[preset];
    if (!settings) {
        console.warn(`Unknown preset: ${preset}`);
        return;
    }
    
    GameConfig.rendering.shadows.enabled = settings.shadows;
    GameConfig.rendering.shadows.mapSize = settings.shadowMapSize;
    GameConfig.rendering.pixelRatioMax = settings.pixelRatio;
    GameConfig.rendering.antialias = settings.antialias;
    
    console.log(`Applied ${preset} performance preset`);
}

