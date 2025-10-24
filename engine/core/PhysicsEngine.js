import * as THREE from 'three';

export class PhysicsEngine {
    constructor() {
        this.player = null;
        this.level = null;
        this.gravity = -20.0;
    }
    
    registerPlayer(player) {
        this.player = player;
    }
    
    registerLevel(level) {
        this.level = level;
    }
    
    update(deltaTime) {
        if (!this.player) return;
        
        // Check ground collision
        this.checkGroundCollision();
        
        // Check wall collisions
        this.checkWallCollisions();
        
        // Keep player above ground minimum (adjusted for dog)
        if (this.player.position.y < 0.8) {
            this.player.position.y = 0.8;
            this.player.velocity.y = 0;
            this.player.setGrounded(true);
        }
    }
    
    checkGroundCollision() {
        // Simple ground check at y = 0
        // Dog's feet are at position.y - 0.8 (sitting pose)
        const feetHeight = this.player.position.y - 0.8;
        
        if (feetHeight <= 0.1) {
            this.player.setGrounded(true);
            this.player.position.y = 0.8; // Keep dog at height 0.8 (feet at 0)
            
            // Stop downward velocity when on ground
            if (this.player.velocity.y < 0) {
                this.player.velocity.y = 0;
            }
        } else {
            this.player.setGrounded(false);
        }
        
        // Advanced: Ray cast for elevated surfaces (optional for future)
        // For now, just use simple Y=0 ground plane
    }
    
    checkWallCollisions() {
        if (!this.level) return;
        
        const playerBox = this.player.getBoundingBox();
        const colliders = this.level.getColliders();
        
        // Check collision with each collider (walls, buildings, trees, etc.)
        for (const collider of colliders) {
            // Skip if collider is not defined
            if (!collider) continue;
            
            // Create bounding box for collider
            const box = new THREE.Box3().setFromObject(collider);
            
            // Only check horizontal collisions (ignore Y axis for ground)
            // Check if boxes intersect on X and Z axes
            if (this.boxesIntersectHorizontal(playerBox, box)) {
                // Simple collision response: push player out
                this.resolveCollision(playerBox, box);
            }
        }
    }
    
    boxesIntersectHorizontal(box1, box2) {
        // Check intersection on X and Z axes only
        return (
            box1.min.x <= box2.max.x &&
            box1.max.x >= box2.min.x &&
            box1.min.z <= box2.max.z &&
            box1.max.z >= box2.min.z
        );
    }
    
    resolveCollision(playerBox, obstacleBox) {
        // Calculate overlap on each axis
        const overlapX = Math.min(
            playerBox.max.x - obstacleBox.min.x,
            obstacleBox.max.x - playerBox.min.x
        );
        
        const overlapZ = Math.min(
            playerBox.max.z - obstacleBox.min.z,
            obstacleBox.max.z - playerBox.min.z
        );
        
        // Push player out on axis with smallest overlap
        if (overlapX < overlapZ) {
            // Push on X axis
            if (this.player.position.x < (obstacleBox.min.x + obstacleBox.max.x) / 2) {
                this.player.position.x -= overlapX;
            } else {
                this.player.position.x += overlapX;
            }
        } else {
            // Push on Z axis
            if (this.player.position.z < (obstacleBox.min.z + obstacleBox.max.z) / 2) {
                this.player.position.z -= overlapZ;
            } else {
                this.player.position.z += overlapZ;
            }
        }
    }
}

