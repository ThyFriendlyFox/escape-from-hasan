import * as THREE from 'three';

export class ThirdPersonCamera {
    constructor(target, aspect) {
        this.target = target;
        
        // Create camera
        this.camera = new THREE.PerspectiveCamera(
            75, // FOV
            aspect,
            0.1, // Near plane
            1000 // Far plane
        );
        
        // Camera offset from player (adjusted for dog)
        this.offset = new THREE.Vector3(0, 2, 4);
        this.currentOffset = this.offset.clone();
        
        // Look offset (where camera looks relative to player) - lower for dog
        this.lookOffset = new THREE.Vector3(0, 0.5, 0);
        
        // Camera rotation (in radians)
        this.horizontalAngle = 0;
        this.verticalAngle = 0.3; // Slight downward angle
        
        // Camera settings
        this.mouseSensitivity = 0.002;
        this.minVerticalAngle = -Math.PI / 3; // -60 degrees
        this.maxVerticalAngle = Math.PI / 3; // 60 degrees
        this.cameraDistance = 4; // Closer for dog
        this.cameraHeight = 2; // Lower for dog
        this.smoothing = 0.1; // Camera smoothing factor
        
        // Initialize camera position
        this.updateCameraPosition();
    }
    
    update(deltaTime, input) {
        // Update camera rotation based on mouse input (independent of player)
        if (input.isPointerLocked) {
            this.horizontalAngle -= input.mouseDeltaX * this.mouseSensitivity;
            this.verticalAngle -= input.mouseDeltaY * this.mouseSensitivity;
            
            // Clamp vertical angle
            this.verticalAngle = Math.max(
                this.minVerticalAngle,
                Math.min(this.maxVerticalAngle, this.verticalAngle)
            );
        }
        
        // Update camera position
        this.updateCameraPosition();
    }
    
    getHorizontalAngle() {
        return this.horizontalAngle;
    }
    
    updateCameraPosition() {
        // Calculate target position (player position + look offset)
        const targetPosition = this.target.getPosition().clone();
        targetPosition.add(this.lookOffset);
        
        // Calculate camera offset based on angles
        const horizontalDistance = this.cameraDistance * Math.cos(this.verticalAngle);
        const verticalDistance = this.cameraDistance * Math.sin(this.verticalAngle);
        
        const offsetX = horizontalDistance * Math.sin(this.horizontalAngle);
        const offsetZ = horizontalDistance * Math.cos(this.horizontalAngle);
        const offsetY = verticalDistance + this.cameraHeight;
        
        // Calculate desired camera position
        const desiredPosition = new THREE.Vector3(
            targetPosition.x + offsetX,
            targetPosition.y + offsetY,
            targetPosition.z + offsetZ
        );
        
        // Smoothly interpolate camera position
        this.camera.position.lerp(desiredPosition, this.smoothing);
        
        // Make camera look at target
        this.camera.lookAt(targetPosition);
    }
    
    handleResize(aspect) {
        this.camera.aspect = aspect;
        this.camera.updateProjectionMatrix();
    }
    
    getCamera() {
        return this.camera;
    }
}

