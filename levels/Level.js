import * as THREE from 'three';
import { DogModel } from '../assets/models/DogModel.js';

export class Level {
    constructor(levelName) {
        this.levelName = levelName;
        this.objects = [];
        this.colliders = [];
        this.spawnPoint = new THREE.Vector3(0, 2, 0);
    }
    
    async load(scene) {
        console.log(`Loading level: ${this.levelName}`);
        
        try {
            // Create ground plane
            console.log('Creating ground...');
            this.createGround(scene);
            
            // Create environment objects
            console.log('Creating environment...');
            this.createEnvironment(scene);
            
            // Create some obstacles/buildings
            console.log('Creating obstacles...');
            this.createObstacles(scene);
            
            // Add the wireframe dog
            console.log('Adding wireframe dog...');
            this.createWireframeDog(scene);
            
            console.log(`Level ${this.levelName} loaded successfully`);
        } catch (error) {
            console.error('Error loading level:', error);
            throw error;
        }
    }
    
    createGround(scene) {
        // Create a large ground plane with a simple texture
        const groundSize = 200;
        const groundGeometry = new THREE.PlaneGeometry(groundSize, groundSize, 20, 20);
        
        // Create a simple grass-like texture using canvas
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        
        // Base grass color
        ctx.fillStyle = '#4a7c3a';
        ctx.fillRect(0, 0, 512, 512);
        
        // Add some variation
        for (let i = 0; i < 1000; i++) {
            const x = Math.random() * 512;
            const y = Math.random() * 512;
            const shade = Math.floor(Math.random() * 30);
            ctx.fillStyle = `rgb(${74 + shade}, ${124 + shade}, ${58 + shade})`;
            ctx.fillRect(x, y, 4, 4);
        }
        
        const groundTexture = new THREE.CanvasTexture(canvas);
        groundTexture.wrapS = THREE.RepeatWrapping;
        groundTexture.wrapT = THREE.RepeatWrapping;
        groundTexture.repeat.set(20, 20);
        
        const groundMaterial = new THREE.MeshLambertMaterial({ 
            map: groundTexture,
            side: THREE.DoubleSide
        });
        
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        ground.position.y = 0;
        
        scene.add(ground);
        this.objects.push(ground);
        // Don't add ground to colliders - it's handled separately by ground check
        // this.colliders.push(ground);
    }
    
    createEnvironment(scene) {
        // Create some trees using simple cylinders and cones
        const treePositions = [
            { x: 10, z: 10 },
            { x: -15, z: 8 },
            { x: 20, z: -12 },
            { x: -10, z: -15 },
            { x: 15, z: 20 },
            { x: -20, z: -20 },
            { x: 25, z: 5 },
            { x: -25, z: 15 }
        ];
        
        treePositions.forEach(pos => {
            const tree = this.createTree();
            tree.position.set(pos.x, 0, pos.z);
            scene.add(tree);
            this.objects.push(tree);
            this.colliders.push(tree);
        });
        
        // Add some rocks
        const rockPositions = [
            { x: 5, z: -8 },
            { x: -8, z: 12 },
            { x: 18, z: 15 },
            { x: -12, z: -10 }
        ];
        
        rockPositions.forEach(pos => {
            const rock = this.createRock();
            rock.position.set(pos.x, 0.5, pos.z);
            scene.add(rock);
            this.objects.push(rock);
            this.colliders.push(rock);
        });
    }
    
    createTree() {
        const tree = new THREE.Group();
        
        // Trunk
        const trunkGeometry = new THREE.CylinderGeometry(0.3, 0.4, 4, 8);
        
        // Create simple bark texture
        const barkCanvas = document.createElement('canvas');
        barkCanvas.width = 64;
        barkCanvas.height = 64;
        const ctx = barkCanvas.getContext('2d');
        ctx.fillStyle = '#4a3728';
        ctx.fillRect(0, 0, 64, 64);
        for (let i = 0; i < 50; i++) {
            ctx.fillStyle = `rgb(${Math.random() * 30 + 44}, ${Math.random() * 25 + 30}, ${Math.random() * 20 + 20})`;
            ctx.fillRect(Math.random() * 64, Math.random() * 64, 3, 3);
        }
        
        const trunkTexture = new THREE.CanvasTexture(barkCanvas);
        const trunkMaterial = new THREE.MeshLambertMaterial({ map: trunkTexture });
        const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
        trunk.position.y = 2;
        trunk.castShadow = true;
        trunk.receiveShadow = true;
        tree.add(trunk);
        
        // Foliage (simple cone)
        const foliageGeometry = new THREE.ConeGeometry(2, 4, 8);
        const foliageMaterial = new THREE.MeshLambertMaterial({ color: 0x228B22 });
        const foliage = new THREE.Mesh(foliageGeometry, foliageMaterial);
        foliage.position.y = 5;
        foliage.castShadow = true;
        foliage.receiveShadow = true;
        tree.add(foliage);
        
        return tree;
    }
    
    createRock() {
        // Create irregular rock shape using dodecahedron
        const geometry = new THREE.DodecahedronGeometry(0.8, 0);
        
        // Randomize vertices slightly for more natural look
        const positions = geometry.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            positions.setX(i, positions.getX(i) * (0.8 + Math.random() * 0.4));
            positions.setY(i, positions.getY(i) * (0.8 + Math.random() * 0.4));
            positions.setZ(i, positions.getZ(i) * (0.8 + Math.random() * 0.4));
        }
        geometry.computeVertexNormals();
        
        const material = new THREE.MeshLambertMaterial({ 
            color: 0x808080,
            flatShading: true 
        });
        const rock = new THREE.Mesh(geometry, material);
        rock.castShadow = true;
        rock.receiveShadow = true;
        rock.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        
        return rock;
    }
    
    createObstacles(scene) {
        // Create some simple buildings/walls
        const obstacles = [
            { x: 30, z: 0, width: 5, height: 6, depth: 5, color: 0xA0522D },
            { x: -30, z: 10, width: 4, height: 4, depth: 8, color: 0x8B4513 },
            { x: 0, z: 30, width: 10, height: 3, depth: 2, color: 0x696969 },
            { x: 20, z: -25, width: 6, height: 5, depth: 6, color: 0x8B7355 }
        ];
        
        obstacles.forEach(obs => {
            const building = this.createBuilding(obs.width, obs.height, obs.depth, obs.color);
            building.position.set(obs.x, obs.height / 2, obs.z);
            scene.add(building);
            this.objects.push(building);
            this.colliders.push(building);
        });
    }
    
    createBuilding(width, height, depth, color) {
        const geometry = new THREE.BoxGeometry(width, height, depth);
        
        // Create simple brick texture
        const canvas = document.createElement('canvas');
        canvas.width = 128;
        canvas.height = 128;
        const ctx = canvas.getContext('2d');
        
        // Extract RGB from hex color
        const r = (color >> 16) & 0xff;
        const g = (color >> 8) & 0xff;
        const b = color & 0xff;
        
        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.fillRect(0, 0, 128, 128);
        
        // Add brick pattern
        ctx.strokeStyle = `rgb(${r * 0.7}, ${g * 0.7}, ${b * 0.7})`;
        ctx.lineWidth = 2;
        for (let y = 0; y < 128; y += 16) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(128, y);
            ctx.stroke();
        }
        for (let x = 0; x < 128; x += 32) {
            for (let y = 0; y < 128; y += 32) {
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x, y + 16);
                ctx.stroke();
            }
        }
        
        const texture = new THREE.CanvasTexture(canvas);
        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(2, 2);
        
        const material = new THREE.MeshLambertMaterial({ map: texture });
        const building = new THREE.Mesh(geometry, material);
        building.castShadow = true;
        building.receiveShadow = true;
        
        return building;
    }
    
    createWireframeDog(scene) {
        // Removed the static dog since player is now a dog!
        // Leaving this here in case you want to add more dogs later
        console.log('Player is now a dog - static dog removed');
    }
    
    update(deltaTime) {
        // Update dynamic level elements if any
        // For now, this is static
    }
    
    getColliders() {
        return this.colliders;
    }
    
    getSpawnPoint() {
        return this.spawnPoint.clone();
    }
}

