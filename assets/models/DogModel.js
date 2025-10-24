import * as THREE from 'three';
import { HuskyTexture } from '../textures/HuskyTexture.js';

/**
 * Low-poly Dog Model (Husky style)
 * Created as a single wireframe geometry
 */
export class DogModel {
    constructor() {
        this.mesh = null;
        this.geometry = null;
        this.originalPositions = null; // Store original vertex positions
    }
    
    createModel() {
        // Create a single BufferGeometry for the entire dog
        const geometry = new THREE.BufferGeometry();
        
        // Define vertices for the low-poly dog
        // Sitting husky with pointed ears
        const vertices = new Float32Array([
            // Head (front face) - 0-7
            0, 1.8, 0.3,      // 0 - top center
            -0.25, 1.5, 0.4,  // 1 - top left
            0.25, 1.5, 0.4,   // 2 - top right
            -0.3, 1.2, 0.3,   // 3 - mid left
            0.3, 1.2, 0.3,    // 4 - mid right
            -0.2, 1.0, 0.4,   // 5 - bottom left
            0.2, 1.0, 0.4,    // 6 - bottom right
            0, 0.9, 0.35,     // 7 - bottom center
            
            // Head (back face) - 8-15
            0, 1.8, 0,        // 8 - top center back
            -0.25, 1.5, 0,    // 9 - top left back
            0.25, 1.5, 0,     // 10 - top right back
            -0.3, 1.2, 0,     // 11 - mid left back
            0.3, 1.2, 0,      // 12 - mid right back
            -0.2, 1.0, 0.1,   // 13 - bottom left back
            0.2, 1.0, 0.1,    // 14 - bottom right back
            0, 0.9, 0.15,     // 15 - bottom center back
            
            // Left Ear - 16-19
            -0.25, 1.5, 0.2,  // 16 - base inner
            -0.25, 1.5, 0.1,  // 17 - base outer
            -0.35, 2.2, 0.2,  // 18 - tip inner
            -0.4, 2.2, 0.1,   // 19 - tip outer
            
            // Right Ear - 20-23
            0.25, 1.5, 0.2,   // 20 - base inner
            0.25, 1.5, 0.1,   // 21 - base outer
            0.35, 2.2, 0.2,   // 22 - tip inner
            0.4, 2.2, 0.1,    // 23 - tip outer
            
            // Neck/Chest - 24-31
            -0.2, 0.9, 0.3,   // 24 - neck left front
            0.2, 0.9, 0.3,    // 25 - neck right front
            -0.2, 0.9, 0.1,   // 26 - neck left back
            0.2, 0.9, 0.1,    // 27 - neck right back
            -0.3, 0.5, 0.3,   // 28 - chest left front
            0.3, 0.5, 0.3,    // 29 - chest right front
            -0.3, 0.5, 0.0,   // 30 - chest left back
            0.3, 0.5, 0.0,    // 31 - chest right back
            
            // Body (sitting) - 32-39
            -0.3, 0.5, 0.3,   // 32 - upper body left front
            0.3, 0.5, 0.3,    // 33 - upper body right front
            -0.3, 0.5, -0.3,  // 34 - upper body left back
            0.3, 0.5, -0.3,   // 35 - upper body right back
            -0.35, 0.1, 0.2,  // 36 - lower body left front
            0.35, 0.1, 0.2,   // 37 - lower body right front
            -0.35, 0.1, -0.5, // 38 - lower body left back
            0.35, 0.1, -0.5,  // 39 - lower body right back
            
            // Front Left Leg - 40-43
            -0.25, 0.5, 0.2,  // 40 - top front
            -0.25, 0.5, 0.1,  // 41 - top back
            -0.25, 0.0, 0.2,  // 42 - bottom front
            -0.25, 0.0, 0.1,  // 43 - bottom back
            
            // Front Right Leg - 44-47
            0.25, 0.5, 0.2,   // 44 - top front
            0.25, 0.5, 0.1,   // 45 - top back
            0.25, 0.0, 0.2,   // 46 - bottom front
            0.25, 0.0, 0.1,   // 47 - bottom back
            
            // Back Left Leg (sitting) - 48-51
            -0.3, 0.2, -0.3,  // 48 - top
            -0.3, 0.0, -0.4,  // 49 - bottom back
            -0.3, 0.0, -0.1,  // 50 - bottom front
            -0.25, 0.1, -0.3, // 51 - mid
            
            // Back Right Leg (sitting) - 52-55
            0.3, 0.2, -0.3,   // 52 - top
            0.3, 0.0, -0.4,   // 53 - bottom back
            0.3, 0.0, -0.1,   // 54 - bottom front
            0.25, 0.1, -0.3,  // 55 - mid
            
            // Tail - 56-59
            0, 0.3, -0.5,     // 56 - base
            -0.1, 0.5, -0.7,  // 57 - mid left
            0.1, 0.5, -0.7,   // 58 - mid right
            0, 0.8, -0.6,     // 59 - tip (curled up)
            
            // Snout - 60-63
            0, 1.1, 0.5,      // 60 - top
            -0.1, 1.0, 0.6,   // 61 - left
            0.1, 1.0, 0.6,    // 62 - right
            0, 0.9, 0.55,     // 63 - bottom
            
            // Collar - 64+ (high detail circular collar around neck)
            // Creating a detailed collar with 32 segments for smoothness
        ]);
        
        // Add collar vertices programmatically for high detail
        const collarVertices = [];
        const collarSegments = 32; // Lots of vertices for smooth collar!
        const collarRadius = 0.35;
        const collarHeight = 0.85; // At neck level
        const collarThickness = 0.08;
        
        // Outer ring of collar
        for (let i = 0; i < collarSegments; i++) {
            const angle = (i / collarSegments) * Math.PI * 2;
            const x = Math.cos(angle) * collarRadius;
            const z = Math.sin(angle) * collarRadius;
            
            // Outer edge
            collarVertices.push(x, collarHeight + collarThickness / 2, z);
        }
        
        // Inner ring of collar
        for (let i = 0; i < collarSegments; i++) {
            const angle = (i / collarSegments) * Math.PI * 2;
            const x = Math.cos(angle) * (collarRadius - 0.05);
            const z = Math.sin(angle) * (collarRadius - 0.05);
            
            // Inner edge
            collarVertices.push(x, collarHeight + collarThickness / 2, z);
        }
        
        // Bottom outer ring
        for (let i = 0; i < collarSegments; i++) {
            const angle = (i / collarSegments) * Math.PI * 2;
            const x = Math.cos(angle) * collarRadius;
            const z = Math.sin(angle) * collarRadius;
            
            collarVertices.push(x, collarHeight - collarThickness / 2, z);
        }
        
        // Bottom inner ring
        for (let i = 0; i < collarSegments; i++) {
            const angle = (i / collarSegments) * Math.PI * 2;
            const x = Math.cos(angle) * (collarRadius - 0.05);
            const z = Math.sin(angle) * (collarRadius - 0.05);
            
            collarVertices.push(x, collarHeight - collarThickness / 2, z);
        }
        
        // Merge collar vertices with main vertices array
        const allVertices = new Float32Array(vertices.length + collarVertices.length);
        allVertices.set(vertices);
        allVertices.set(collarVertices, vertices.length);
        
        const collarStartIdx = vertices.length / 3; // Start index for collar vertices
        
        // Define faces (triangles)
        const indices = new Uint16Array([
            // Head front
            0, 1, 3,  0, 3, 5,  0, 5, 7,  0, 7, 6,  0, 6, 4,  0, 4, 2,
            1, 3, 5,  2, 4, 6,  5, 7, 6,
            
            // Head back
            8, 9, 11,  8, 11, 13,  8, 13, 15,  8, 15, 14,  8, 14, 12,  8, 12, 10,
            
            // Head sides
            1, 9, 3,  3, 9, 11,  2, 10, 4,  4, 10, 12,
            3, 11, 5,  5, 11, 13,  4, 12, 6,  6, 12, 14,
            5, 13, 7,  7, 13, 15,  6, 14, 7,  7, 14, 15,
            
            // Left Ear
            16, 17, 18,  17, 18, 19,  16, 18, 1,  17, 19, 9,
            
            // Right Ear
            20, 21, 22,  21, 22, 23,  20, 22, 2,  21, 23, 10,
            
            // Neck
            24, 25, 28,  25, 28, 29,  26, 27, 30,  27, 30, 31,
            24, 26, 28,  28, 26, 30,  25, 27, 29,  29, 27, 31,
            
            // Body front
            32, 33, 36,  33, 36, 37,
            
            // Body back
            34, 35, 38,  35, 38, 39,
            
            // Body sides
            32, 34, 36,  36, 34, 38,  33, 35, 37,  37, 35, 39,
            
            // Body top
            32, 33, 34,  33, 34, 35,
            
            // Front Left Leg
            40, 41, 42,  41, 42, 43,  40, 42, 41,  41, 43, 42,
            
            // Front Right Leg
            44, 45, 46,  45, 46, 47,  44, 46, 45,  45, 47, 46,
            
            // Back Left Leg
            48, 49, 51,  48, 50, 51,  49, 50, 51,
            
            // Back Right Leg
            52, 53, 55,  52, 54, 55,  53, 54, 55,
            
            // Tail
            56, 57, 58,  57, 58, 59,  56, 57, 59,  56, 58, 59,
            
            // Snout
            60, 61, 63,  60, 62, 63,  61, 62, 63,
            60, 61, 7,  60, 62, 7,
        ]);
        
        // Add collar indices programmatically
        const collarIndices = [];
        
        // Connect outer and inner rings (top surface)
        for (let i = 0; i < collarSegments; i++) {
            const next = (i + 1) % collarSegments;
            const outer1 = collarStartIdx + i;
            const outer2 = collarStartIdx + next;
            const inner1 = collarStartIdx + collarSegments + i;
            const inner2 = collarStartIdx + collarSegments + next;
            
            // Top surface triangles
            collarIndices.push(outer1, outer2, inner1);
            collarIndices.push(inner1, outer2, inner2);
        }
        
        // Connect top outer to bottom outer (outer wall)
        for (let i = 0; i < collarSegments; i++) {
            const next = (i + 1) % collarSegments;
            const topOuter1 = collarStartIdx + i;
            const topOuter2 = collarStartIdx + next;
            const bottomOuter1 = collarStartIdx + collarSegments * 2 + i;
            const bottomOuter2 = collarStartIdx + collarSegments * 2 + next;
            
            collarIndices.push(topOuter1, topOuter2, bottomOuter1);
            collarIndices.push(bottomOuter1, topOuter2, bottomOuter2);
        }
        
        // Connect top inner to bottom inner (inner wall)
        for (let i = 0; i < collarSegments; i++) {
            const next = (i + 1) % collarSegments;
            const topInner1 = collarStartIdx + collarSegments + i;
            const topInner2 = collarStartIdx + collarSegments + next;
            const bottomInner1 = collarStartIdx + collarSegments * 3 + i;
            const bottomInner2 = collarStartIdx + collarSegments * 3 + next;
            
            collarIndices.push(topInner1, bottomInner1, topInner2);
            collarIndices.push(topInner2, bottomInner1, bottomInner2);
        }
        
        // Connect bottom outer and inner rings (bottom surface)
        for (let i = 0; i < collarSegments; i++) {
            const next = (i + 1) % collarSegments;
            const outer1 = collarStartIdx + collarSegments * 2 + i;
            const outer2 = collarStartIdx + collarSegments * 2 + next;
            const inner1 = collarStartIdx + collarSegments * 3 + i;
            const inner2 = collarStartIdx + collarSegments * 3 + next;
            
            // Bottom surface triangles
            collarIndices.push(outer1, inner1, outer2);
            collarIndices.push(inner1, inner2, outer2);
        }
        
        // Merge indices
        const allIndices = new Uint16Array(indices.length + collarIndices.length);
        allIndices.set(indices);
        allIndices.set(collarIndices, indices.length);
        
        geometry.setAttribute('position', new THREE.BufferAttribute(allVertices, 3));
        geometry.setIndex(new THREE.BufferAttribute(allIndices, 1));
        geometry.computeVertexNormals();
        
        // Create vertex colors for black and white pattern + red collar
        const colors = new Float32Array(allVertices.length); // Same length as vertices (RGB per vertex)
        
        for (let i = 0; i < allVertices.length / 3; i++) {
            const vertexIndex = i;
            let color;
            
            // Check if this is a collar vertex
            if (vertexIndex >= collarStartIdx && vertexIndex < collarStartIdx + collarSegments * 4) {
                // Red collar with some variation
                const variation = Math.sin(vertexIndex * 0.5) * 0.1;
                color = [0.9 + variation, 0.1, 0.1]; // Bright red
            }
            // Create a husky-like black and white pattern
            else if (
                // Head white parts (face, snout)
                (vertexIndex >= 0 && vertexIndex <= 7) || 
                (vertexIndex >= 60 && vertexIndex <= 63) ||
                // Chest/front white
                (vertexIndex >= 24 && vertexIndex <= 29) ||
                // Front legs white
                (vertexIndex >= 40 && vertexIndex <= 47) ||
                // Some body white
                (vertexIndex >= 36 && vertexIndex <= 37)
            ) {
                color = [1.0, 1.0, 1.0]; // White
            } else {
                color = [0.1, 0.1, 0.1]; // Dark gray/black
            }
            
            colors[i * 3] = color[0];     // R
            colors[i * 3 + 1] = color[1]; // G
            colors[i * 3 + 2] = color[2]; // B
        }
        
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        
        // Store geometry reference and original positions
        this.geometry = geometry;
        this.originalPositions = new Float32Array(allVertices);
        
        // Make geometry dynamic so we can update it
        geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
        
        // Create a group to hold both the solid and wireframe
        const group = new THREE.Group();
        
        // Generate husky texture
        const texture = HuskyTexture.create();
        
        // Create solid mesh with texture
        const solidMaterial = new THREE.MeshLambertMaterial({
            map: texture,
            side: THREE.DoubleSide
        });
        
        const solidMesh = new THREE.Mesh(geometry, solidMaterial);
        solidMesh.castShadow = true;
        solidMesh.receiveShadow = true;
        
        // Create wireframe mesh on top
        const wireframeGeometry = geometry.clone();
        const wireframeMaterial = new THREE.MeshBasicMaterial({
            color: 0x00ffff,      // Cyan/light blue color
            wireframe: true,
            wireframeLinewidth: 2
        });
        
        const wireframeMesh = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
        wireframeMesh.scale.set(1.001, 1.001, 1.001); // Slightly larger to prevent z-fighting
        
        group.add(solidMesh);
        group.add(wireframeMesh);
        
        this.mesh = group;
        this.solidMesh = solidMesh;
        this.wireframeMesh = wireframeMesh;
        
        return this.mesh;
    }
    
    /**
     * Animate the dog by deforming vertices
     */
    animate(animationState, time) {
        if (!this.geometry || !this.originalPositions) return;
        
        const positions = this.geometry.attributes.position.array;
        const wireframePositions = this.wireframeMesh.geometry.attributes.position.array;
        
        // Reset to original positions
        for (let i = 0; i < this.originalPositions.length; i++) {
            positions[i] = this.originalPositions[i];
        }
        
        // Apply animations based on state
        switch (animationState) {
            case 'idle':
                this.animateIdle(positions, time);
                break;
            case 'walk':
                this.animateWalk(positions, time);
                break;
            case 'run':
                this.animateRun(positions, time);
                break;
            case 'jump':
                this.animateJump(positions, time);
                break;
        }
        
        // Copy positions to wireframe mesh
        for (let i = 0; i < positions.length; i++) {
            wireframePositions[i] = positions[i];
        }
        
        // Mark both geometries as needing update
        this.geometry.attributes.position.needsUpdate = true;
        this.geometry.computeVertexNormals();
        
        this.wireframeMesh.geometry.attributes.position.needsUpdate = true;
        this.wireframeMesh.geometry.computeVertexNormals();
    }
    
    animateIdle(positions, time) {
        // Subtle breathing - expand/contract chest
        const breathe = Math.sin(time * 2) * 0.02;
        
        // Chest vertices (28-31)
        for (let i = 28; i <= 31; i++) {
            const idx = i * 3;
            // Expand chest slightly
            positions[idx] *= (1 + breathe);     // X
            positions[idx + 2] *= (1 + breathe); // Z
        }
        
        // Tail wag slowly
        const tailWag = Math.sin(time * 3) * 0.15;
        
        // Tail vertices (56-59)
        for (let i = 56; i <= 59; i++) {
            const idx = i * 3;
            positions[idx] += tailWag * (i - 55) * 0.1; // Progressive wag
        }
        
        // Ear twitch
        const earTwitch = Math.sin(time * 5) * 0.03;
        
        // Left ear tip (18-19)
        positions[18 * 3 + 1] += earTwitch;
        positions[19 * 3 + 1] += earTwitch;
    }
    
    animateWalk(positions, time) {
        const walkCycle = time * 8;
        
        // Body bob
        const bob = Math.sin(walkCycle) * 0.05;
        
        // Body vertices (32-39) - move up/down
        for (let i = 32; i <= 39; i++) {
            positions[i * 3 + 1] += bob;
        }
        
        // Front legs alternate
        const leftLegPhase = Math.sin(walkCycle);
        const rightLegPhase = Math.sin(walkCycle + Math.PI);
        
        // Front left leg (40-43) - stretch forward/back
        for (let i = 40; i <= 43; i++) {
            positions[i * 3 + 2] += leftLegPhase * 0.15;
        }
        
        // Front right leg (44-47) - opposite phase
        for (let i = 44; i <= 47; i++) {
            positions[i * 3 + 2] += rightLegPhase * 0.15;
        }
        
        // Back legs shift
        for (let i = 48; i <= 51; i++) {
            positions[i * 3 + 2] -= leftLegPhase * 0.08;
        }
        for (let i = 52; i <= 55; i++) {
            positions[i * 3 + 2] -= rightLegPhase * 0.08;
        }
        
        // Tail wag faster
        const tailWag = Math.sin(walkCycle * 2) * 0.2;
        for (let i = 56; i <= 59; i++) {
            const idx = i * 3;
            positions[idx] += tailWag * (i - 55) * 0.15;
        }
        
        // Head bob slightly
        for (let i = 0; i <= 15; i++) {
            positions[i * 3 + 1] += bob * 0.5;
        }
    }
    
    animateRun(positions, time) {
        const runCycle = time * 12;
        
        // Stronger body bob
        const bob = Math.sin(runCycle) * 0.12;
        
        // Entire body bobs
        for (let i = 32; i <= 39; i++) {
            positions[i * 3 + 1] += bob;
        }
        
        // Legs stretch more dramatically
        const leftLegPhase = Math.sin(runCycle);
        const rightLegPhase = Math.sin(runCycle + Math.PI);
        
        // Front legs - bigger stretch
        for (let i = 40; i <= 43; i++) {
            positions[i * 3 + 2] += leftLegPhase * 0.25;
            positions[i * 3 + 1] -= Math.abs(leftLegPhase) * 0.05; // Compress when extended
        }
        
        for (let i = 44; i <= 47; i++) {
            positions[i * 3 + 2] += rightLegPhase * 0.25;
            positions[i * 3 + 1] -= Math.abs(rightLegPhase) * 0.05;
        }
        
        // Back legs push harder
        for (let i = 48; i <= 51; i++) {
            positions[i * 3 + 2] -= leftLegPhase * 0.15;
        }
        for (let i = 52; i <= 55; i++) {
            positions[i * 3 + 2] -= rightLegPhase * 0.15;
        }
        
        // Tail streams behind
        const tailStream = Math.sin(runCycle * 1.5) * 0.25;
        for (let i = 56; i <= 59; i++) {
            const idx = i * 3;
            positions[idx] += tailStream * (i - 55) * 0.2;
            positions[idx + 2] -= (i - 55) * 0.05; // Pull back
        }
        
        // Head bobs more
        for (let i = 0; i <= 15; i++) {
            positions[i * 3 + 1] += bob * 0.6;
        }
        
        // Body squash and stretch
        const stretch = Math.sin(runCycle) * 0.05;
        for (let i = 32; i <= 39; i++) {
            positions[i * 3 + 2] *= (1 + stretch); // Stretch along Z axis
        }
        
        // Ears flap back
        for (let i = 18; i <= 19; i++) {
            positions[i * 3 + 2] -= 0.1;
        }
        for (let i = 22; i <= 23; i++) {
            positions[i * 3 + 2] -= 0.1;
        }
    }
    
    animateJump(positions, time) {
        // Squash and stretch effect
        const stretch = 0.1;
        
        // Stretch body upward
        for (let i = 0; i <= 63; i++) {
            positions[i * 3 + 1] *= (1 + stretch);
        }
        
        // Compress horizontally
        for (let i = 0; i <= 63; i++) {
            const idx = i * 3;
            positions[idx] *= (1 - stretch * 0.5);     // X
            positions[idx + 2] *= (1 - stretch * 0.5); // Z
        }
        
        // Legs tuck in
        for (let i = 40; i <= 47; i++) {
            positions[i * 3 + 1] += 0.1;
        }
        
        // Tail straight up
        for (let i = 56; i <= 59; i++) {
            positions[i * 3 + 1] += (i - 55) * 0.15;
        }
        
        // Ears back
        positions[18 * 3 + 2] -= 0.05;
        positions[19 * 3 + 2] -= 0.05;
        positions[22 * 3 + 2] -= 0.05;
        positions[23 * 3 + 2] -= 0.05;
    }
}

