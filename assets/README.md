# Assets Directory

This directory contains all game assets including models, textures, and other media files.

## Structure

```
assets/
├── models/          # 3D character and object models
├── textures/        # Texture utilities (currently procedural)
└── README.md        # This file
```

## Philosophy

This game uses a **minimal asset approach** to ensure:
- Fast loading times
- Small file size
- Compatibility with low-power devices
- No external dependencies

## Models

All models are created programmatically using Three.js primitives:
- `CharacterModel.js` - Low-poly character with animated limbs
- Future models will follow the same pattern

### Creating a New Model

```javascript
import * as THREE from 'three';

export class MyModel {
    constructor() {
        this.model = null;
    }
    
    createModel() {
        const group = new THREE.Group();
        
        // Add geometries
        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshLambertMaterial({ color: 0xff0000 });
        const mesh = new THREE.Mesh(geometry, material);
        
        group.add(mesh);
        this.model = group;
        return group;
    }
}
```

## Textures

Textures are generated procedurally using the Canvas API:
- No image files needed
- Lightweight and fast
- Fully customizable

### Creating Procedural Textures

```javascript
function createTexture(width, height) {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    
    // Draw your texture
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(0, 0, width, height);
    
    // Create Three.js texture
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
}
```

## Photo-Mapped Polygons (Future)

For more detailed models, you can use photo-mapped textures:

1. Take a photo of a real object
2. Create a simple polygon mesh
3. Map the photo as a texture
4. Result: Realistic look with minimal polygons

Example:
```javascript
const loader = new THREE.TextureLoader();
const texture = loader.load('path/to/photo.jpg');
const material = new THREE.MeshLambertMaterial({ map: texture });
```

## Optimization Tips

1. **Keep polygon count low** - Aim for < 1000 triangles per model
2. **Use instancing** - Reuse geometries for repeated objects
3. **Texture atlas** - Combine multiple textures into one
4. **Mipmaps** - Let Three.js generate them automatically
5. **Texture size** - Keep under 512x512 when possible

## Animation

Animations are handled by directly modifying object transforms:
- Simple and performant
- No need for complex animation systems
- Full control over timing and interpolation

See `CharacterModel.js` for examples of procedural animation.

## Adding External Assets (Optional)

If you want to add external assets:

1. Create subdirectories for each type:
   - `models/external/`
   - `textures/external/`
   - `audio/external/`

2. Use Three.js loaders:
   - GLTFLoader for .gltf/.glb models
   - TextureLoader for images
   - AudioLoader for sounds

3. Remember to update `.gitignore` if assets are large

## Performance Considerations

- **Lazy loading**: Load assets only when needed
- **Compression**: Use compressed texture formats (KTX2, Basis)
- **LOD**: Create multiple detail levels for complex objects
- **Culling**: Remove off-screen objects from rendering

## License

All procedural assets are generated at runtime and have no licensing restrictions.
If you add external assets, ensure they have appropriate licenses.

