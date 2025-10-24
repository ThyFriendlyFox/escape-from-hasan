import * as THREE from 'three';

export class CharacterModel {
    constructor() {
        this.model = null;
        this.parts = {};
    }
    
    createModel() {
        // Create a low-poly character using basic geometries
        // This creates a simple humanoid character
        
        const group = new THREE.Group();
        
        // Create simple textures/materials
        const skinColor = 0xffdbac;
        const shirtColor = 0x4169E1; // Royal blue
        const pantsColor = 0x2C3E50; // Dark gray
        const shoeColor = 0x000000; // Black
        
        // Body (torso)
        const bodyGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.3);
        const bodyMaterial = new THREE.MeshLambertMaterial({ color: shirtColor });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 0.2;
        body.castShadow = true;
        body.receiveShadow = true;
        group.add(body);
        this.parts.body = body;
        
        // Head
        const headGeometry = new THREE.BoxGeometry(0.4, 0.4, 0.4);
        const headMaterial = new THREE.MeshLambertMaterial({ color: skinColor });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 0.8;
        head.castShadow = true;
        head.receiveShadow = true;
        group.add(head);
        this.parts.head = head;
        
        // Left Arm
        const armGeometry = new THREE.BoxGeometry(0.2, 0.7, 0.2);
        const armMaterial = new THREE.MeshLambertMaterial({ color: shirtColor });
        const leftArm = new THREE.Mesh(armGeometry, armMaterial);
        leftArm.position.set(-0.4, 0.15, 0);
        leftArm.castShadow = true;
        group.add(leftArm);
        this.parts.leftArm = leftArm;
        
        // Right Arm
        const rightArm = new THREE.Mesh(armGeometry, armMaterial);
        rightArm.position.set(0.4, 0.15, 0);
        rightArm.castShadow = true;
        group.add(rightArm);
        this.parts.rightArm = rightArm;
        
        // Left Leg
        const legGeometry = new THREE.BoxGeometry(0.25, 0.8, 0.25);
        const legMaterial = new THREE.MeshLambertMaterial({ color: pantsColor });
        const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
        leftLeg.position.set(-0.15, -0.6, 0);
        leftLeg.castShadow = true;
        group.add(leftLeg);
        this.parts.leftLeg = leftLeg;
        
        // Right Leg
        const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
        rightLeg.position.set(0.15, -0.6, 0);
        rightLeg.castShadow = true;
        group.add(rightLeg);
        this.parts.rightLeg = rightLeg;
        
        // Left Foot
        const footGeometry = new THREE.BoxGeometry(0.25, 0.15, 0.35);
        const footMaterial = new THREE.MeshLambertMaterial({ color: shoeColor });
        const leftFoot = new THREE.Mesh(footGeometry, footMaterial);
        leftFoot.position.set(-0.15, -1.0, 0.05);
        leftFoot.castShadow = true;
        group.add(leftFoot);
        this.parts.leftFoot = leftFoot;
        
        // Right Foot
        const rightFoot = new THREE.Mesh(footGeometry, footMaterial);
        rightFoot.position.set(0.15, -1.0, 0.05);
        rightFoot.castShadow = true;
        group.add(rightFoot);
        this.parts.rightFoot = rightFoot;
        
        this.model = group;
        return group;
    }
    
    updateAnimation(state, time) {
        if (!this.model || !this.parts) return;
        
        switch (state) {
            case 'idle':
                this.animateIdle(time);
                break;
            case 'walk':
                this.animateWalk(time);
                break;
            case 'run':
                this.animateRun(time);
                break;
            case 'jump':
                this.animateJump(time);
                break;
        }
    }
    
    animateIdle(time) {
        // Subtle breathing animation
        const breathe = Math.sin(time * 2) * 0.02;
        if (this.parts.body) {
            this.parts.body.position.y = 0.2 + breathe;
        }
        
        // Reset limb positions
        if (this.parts.leftArm) this.parts.leftArm.rotation.x = 0;
        if (this.parts.rightArm) this.parts.rightArm.rotation.x = 0;
        if (this.parts.leftLeg) this.parts.leftLeg.rotation.x = 0;
        if (this.parts.rightLeg) this.parts.rightLeg.rotation.x = 0;
    }
    
    animateWalk(time) {
        const walkSpeed = 4;
        const walkAmount = 0.5;
        
        // Swing arms and legs
        const swing = Math.sin(time * walkSpeed) * walkAmount;
        
        if (this.parts.leftArm) this.parts.leftArm.rotation.x = -swing;
        if (this.parts.rightArm) this.parts.rightArm.rotation.x = swing;
        if (this.parts.leftLeg) this.parts.leftLeg.rotation.x = swing;
        if (this.parts.rightLeg) this.parts.rightLeg.rotation.x = -swing;
        
        // Slight body bob
        const bob = Math.abs(Math.sin(time * walkSpeed * 2)) * 0.05;
        if (this.parts.body) {
            this.parts.body.position.y = 0.2 + bob;
        }
    }
    
    animateRun(time) {
        const runSpeed = 8;
        const runAmount = 0.8;
        
        // More exaggerated arm and leg swing
        const swing = Math.sin(time * runSpeed) * runAmount;
        
        if (this.parts.leftArm) this.parts.leftArm.rotation.x = -swing;
        if (this.parts.rightArm) this.parts.rightArm.rotation.x = swing;
        if (this.parts.leftLeg) this.parts.leftLeg.rotation.x = swing;
        if (this.parts.rightLeg) this.parts.rightLeg.rotation.x = -swing;
        
        // More body bob
        const bob = Math.abs(Math.sin(time * runSpeed * 2)) * 0.1;
        if (this.parts.body) {
            this.parts.body.position.y = 0.2 + bob;
        }
        
        // Slight lean forward
        if (this.parts.body) {
            this.parts.body.rotation.x = 0.1;
        }
    }
    
    animateJump(time) {
        // Arms up during jump
        if (this.parts.leftArm) this.parts.leftArm.rotation.x = -1.0;
        if (this.parts.rightArm) this.parts.rightArm.rotation.x = -1.0;
        
        // Legs slightly bent
        if (this.parts.leftLeg) this.parts.leftLeg.rotation.x = 0.3;
        if (this.parts.rightLeg) this.parts.rightLeg.rotation.x = 0.3;
    }
}

