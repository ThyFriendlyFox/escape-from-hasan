# Escape From Hasan

A third-person 3D exploration game built entirely with Three.js, featuring a modular architecture optimized for low-power devices.

## 🎮 Features

- **Third-Person Gameplay**: Smooth third-person camera controls with mouse look
- **Character Movement**: Walk, run, and jump with animated character model
- **Low-Poly Graphics**: Optimized for performance on low-power devices
- **Modular Architecture**: Separated engine, assets, levels, interfaces, and stats systems
- **Multithreaded Stats Engine**: Utilizes Web Workers for performance-intensive calculations
- **Physics Engine**: Custom collision detection and character controller
- **Procedural Textures**: Canvas-based textures to keep file size minimal

## 📁 Project Structure

```
escape-from-hasan/
├── assets/           # Game assets (models, textures)
│   └── models/       # Character and object models
├── engine/           # Core game engine
│   └── core/         # Engine components (Game, Renderer, Physics, etc.)
├── levels/           # Level definitions and generation
├── interfaces/       # UI components
├── stats/            # Stats engine with Web Worker support
├── index.html        # Entry point
├── package.json      # Project configuration
└── README.md         # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- A modern web browser with WebGL support

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd escape-from-hasan
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:8080
```

### Alternative: Run without npm

You can also run the game directly by opening `index.html` in a modern browser that supports ES6 modules. However, some browsers may require a local server due to CORS policies.

## 🎯 Controls

- **WASD**: Move character
- **Shift**: Sprint (consumes stamina)
- **Space**: Jump
- **Mouse**: Look around (click to lock pointer)
- **Escape**: Release pointer lock

## 🏗️ Architecture

### Engine Core (`/engine/core/`)

- **Game.js**: Main game loop and system coordination
- **Renderer.js**: WebGL renderer with performance optimizations
- **SceneManager.js**: Scene setup and environment management
- **Player.js**: Player character controller and state
- **ThirdPersonCamera.js**: Third-person camera system
- **InputManager.js**: Keyboard and mouse input handling
- **PhysicsEngine.js**: Collision detection and physics simulation

### Stats Engine (`/stats/`)

The stats engine uses Web Workers for multithreaded processing:
- **StatsEngineClient.js**: Main thread interface
- **StatsEngineWorker.js**: Worker thread for calculations

Benefits:
- Offloads stat calculations to a separate thread
- Prevents blocking the main rendering loop
- Tracks entity statistics and history
- Generates events based on stat changes

### Assets (`/assets/`)

Low-poly models created with Three.js primitives:
- Procedural character model with animated limbs
- Simple geometric shapes for environment objects
- Canvas-based textures for minimal file size

### Levels (`/levels/`)

Dynamic level generation with:
- Procedural terrain
- Tree and rock placement
- Building obstacles
- Collision mesh generation

### Interfaces (`/interfaces/`)

UI system for:
- HUD elements (health, stamina, position)
- Loading screens
- Notifications and messages

## ⚡ Performance Optimizations

This game is designed to run smoothly on low-power devices:

1. **Low-Poly Models**: All models use minimal polygons
2. **Procedural Textures**: Generated at runtime using Canvas API
3. **Shadow Map Optimization**: Limited resolution for shadows
4. **Fog**: Hides distant objects and reduces draw distance
5. **Pixel Ratio Cap**: Limited to 1.5 for high-DPI displays
6. **Web Workers**: Stats calculations run on a separate thread
7. **Object Pooling**: Reuse objects where possible
8. **Frustum Culling**: Three.js automatically culls off-screen objects
9. **No Anti-aliasing**: Disabled for better performance

## 🔧 Customization

### Adding New Levels

Create a new level file in `/levels/`:

```javascript
import { Level } from './Level.js';

export class MyLevel extends Level {
    async load(scene) {
        // Your level generation code
    }
}
```

### Creating Custom Characters

Extend the CharacterModel class in `/assets/models/`:

```javascript
import { CharacterModel } from './CharacterModel.js';

export class MyCharacter extends CharacterModel {
    createModel() {
        // Your character model code
    }
}
```

### Adding Stats

Register new entities with the stats engine:

```javascript
this.statsEngine.registerEntity('entityId', {
    stat1: value1,
    stat2: value2
});
```

## 🐛 Troubleshooting

### Game doesn't load
- Ensure you're running a local server (not file://)
- Check browser console for errors
- Verify WebGL is supported in your browser

### Low FPS
- Lower the pixel ratio in `Renderer.js`
- Reduce shadow map size in `SceneManager.js`
- Disable shadows entirely for maximum performance

### Controls not working
- Click on the game canvas to enable pointer lock
- Check if another application is capturing input

## 📝 Future Enhancements

- [ ] Add more character animations
- [ ] Implement inventory system
- [ ] Add NPCs and enemies
- [ ] Create multiple levels
- [ ] Add sound effects and music
- [ ] Implement save/load system
- [ ] Add gamepad support
- [ ] Create level editor

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Three.js](https://threejs.org/)
- Inspired by classic third-person adventure games

---

**Note**: This game uses Three.js loaded from a CDN (cdn.jsdelivr.net). You can download Three.js locally for offline development if needed.

