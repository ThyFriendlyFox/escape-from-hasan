import * as THREE from 'three';
import { DogModel } from '../../assets/models/DogModel.js';

export class Player {
    constructor(scene, statsEngine) {
        this.scene = scene;
        this.statsEngine = statsEngine;
        
        // Player object
        this.mesh = null;
        this.dogModel = null;
        
        // Position and rotation
        this.position = new THREE.Vector3(0, 1.5, 0); // Lower for dog
        this.rotation = new THREE.Euler(0, 0, 0);
        this.targetRotation = 0; // Target rotation for smooth turning
        this.rotationSpeed = 8.0; // How fast the dog turns
        
        // Movement properties
        this.velocity = new THREE.Vector3(0, 0, 0);
        this.moveSpeed = 5.0;
        this.sprintMultiplier = 1.8;
        this.jumpForce = 8.0;
        this.isGrounded = false;
        this.isSprinting = false;
        
        // Animation state
        this.animationState = 'idle';
        this.animationTime = 0;
        
        // Stats (managed by stats engine)
        this.health = 100;
        this.maxHealth = 100;
        this.stamina = 100;
        this.maxStamina = 100;
        this.staminaRegenRate = 10; // per second
        this.staminaDrainRate = 20; // per second when sprinting
    }
    
    async init() {
        try {
            // Create dog model
            console.log('Creating dog model...');
            this.dogModel = new DogModel();
            this.mesh = this.dogModel.createModel();
            this.mesh.position.copy(this.position);
            this.mesh.scale.set(1.2, 1.2, 1.2); // Make dog slightly bigger
            // Initial rotation will be set in update loop
            this.scene.add(this.mesh);
            console.log('Dog model added to scene');
            
            // Register with stats engine (if available)
            if (this.statsEngine) {
                this.statsEngine.registerEntity('player', {
                    health: this.health,
                    maxHealth: this.maxHealth,
                    stamina: this.stamina,
                    maxStamina: this.maxStamina
                });
            }
        } catch (error) {
            console.error('Error initializing player:', error);
            throw error;
        }
    }
    
    update(deltaTime, input, cameraRotation) {
        // Update movement (pass camera rotation for direction calculation)
        this.updateMovement(deltaTime, input, cameraRotation);
        
        // Smoothly rotate to target rotation
        this.updateRotation(deltaTime);
        
        // Update stamina
        this.updateStamina(deltaTime);
        
        // Update animation
        this.updateAnimation(deltaTime);
        
        // Update mesh position and rotation
        this.mesh.position.copy(this.position);
        // Add PI to rotation so dog faces forward (accounting for 180° base rotation)
        this.mesh.rotation.y = this.rotation.y + Math.PI;
        
        // Sync with stats engine
        this.syncStats();
    }
    
    updateMovement(deltaTime, input, cameraRotation) {
        const moveDirection = new THREE.Vector3(0, 0, 0);
        
        // Calculate movement direction based on input
        if (input.forward) {
            moveDirection.z -= 1;
        }
        if (input.backward) {
            moveDirection.z += 1;
        }
        if (input.left) {
            moveDirection.x -= 1;
        }
        if (input.right) {
            moveDirection.x += 1;
        }
        
        // Normalize direction
        if (moveDirection.length() > 0) {
            moveDirection.normalize();
            
            // Rotate direction based on CAMERA rotation (not player rotation)
            moveDirection.applyEuler(new THREE.Euler(0, cameraRotation, 0));
            
            // Calculate target rotation for player to face movement direction (reversed 180°)
            this.targetRotation = Math.atan2(moveDirection.x, moveDirection.z) + Math.PI;
        }
        
        // Apply sprint
        this.isSprinting = input.sprint && this.stamina > 0 && moveDirection.length() > 0;
        const currentSpeed = this.isSprinting ? 
            this.moveSpeed * this.sprintMultiplier : 
            this.moveSpeed;
        
        // Apply movement to velocity (horizontal only)
        this.velocity.x = moveDirection.x * currentSpeed;
        this.velocity.z = moveDirection.z * currentSpeed;
        
        // Apply gravity
        if (!this.isGrounded) {
            this.velocity.y -= 20.0 * deltaTime; // Gravity
        } else {
            if (this.velocity.y < 0) {
                this.velocity.y = 0;
            }
            
            // Jump
            if (input.jump) {
                this.velocity.y = this.jumpForce;
                this.isGrounded = false;
            }
        }
        
        // Update position
        this.position.x += this.velocity.x * deltaTime;
        this.position.y += this.velocity.y * deltaTime;
        this.position.z += this.velocity.z * deltaTime;
        
        // Update animation state
        if (moveDirection.length() > 0) {
            this.animationState = this.isSprinting ? 'run' : 'walk';
        } else {
            this.animationState = 'idle';
        }
        
        if (!this.isGrounded) {
            this.animationState = 'jump';
        }
    }
    
    updateRotation(deltaTime) {
        // Smoothly interpolate current rotation to target rotation
        const rotationDiff = this.targetRotation - this.rotation.y;
        
        // Normalize the difference to [-PI, PI]
        let normalizedDiff = rotationDiff;
        while (normalizedDiff > Math.PI) normalizedDiff -= Math.PI * 2;
        while (normalizedDiff < -Math.PI) normalizedDiff += Math.PI * 2;
        
        // Apply smooth rotation
        this.rotation.y += normalizedDiff * this.rotationSpeed * deltaTime;
        
        // Normalize rotation to [0, 2*PI]
        while (this.rotation.y > Math.PI * 2) this.rotation.y -= Math.PI * 2;
        while (this.rotation.y < 0) this.rotation.y += Math.PI * 2;
    }
    
    updateStamina(deltaTime) {
        if (this.isSprinting) {
            this.stamina = Math.max(0, this.stamina - this.staminaDrainRate * deltaTime);
        } else {
            this.stamina = Math.min(this.maxStamina, this.stamina + this.staminaRegenRate * deltaTime);
        }
    }
    
    updateAnimation(deltaTime) {
        this.animationTime += deltaTime;
        
        // Update dog model with vertex deformation animations
        if (this.dogModel) {
            this.dogModel.animate(this.animationState, this.animationTime);
        }
        
        // Keep mesh position synchronized (no additional bob needed now)
        if (this.mesh) {
            this.mesh.position.copy(this.position);
        }
    }
    
    syncStats() {
        this.statsEngine.updateEntity('player', {
            health: this.health,
            stamina: this.stamina,
            position: {
                x: this.position.x,
                y: this.position.y,
                z: this.position.z
            },
            velocity: {
                x: this.velocity.x,
                y: this.velocity.y,
                z: this.velocity.z
            }
        });
    }
    
    getStats() {
        const speed = Math.sqrt(this.velocity.x ** 2 + this.velocity.z ** 2);
        return {
            health: Math.round(this.health),
            stamina: Math.round(this.stamina),
            speed: speed.toFixed(1),
            position: `${this.position.x.toFixed(1)}, ${this.position.y.toFixed(1)}, ${this.position.z.toFixed(1)}`
        };
    }
    
    setGrounded(grounded) {
        this.isGrounded = grounded;
    }
    
    setPosition(x, y, z) {
        this.position.set(x, y, z);
        this.mesh.position.copy(this.position);
    }
    
    getPosition() {
        return this.position.clone();
    }
    
    getBoundingBox() {
        // Return a bounding box for the dog (sitting pose is wider and shorter)
        return new THREE.Box3(
            new THREE.Vector3(
                this.position.x - 0.5,
                this.position.y - 0.8,
                this.position.z - 0.6
            ),
            new THREE.Vector3(
                this.position.x + 0.5,
                this.position.y + 1.5,
                this.position.z + 0.5
            )
        );
    }
    
    destroy() {
        if (this.mesh) {
            this.scene.remove(this.mesh);
        }
    }
}

