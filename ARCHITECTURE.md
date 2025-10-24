# Game Architecture

## Overview

This game follows a modular, component-based architecture designed for maintainability, performance, and scalability.

## System Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        Main Thread                           │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                    Game Loop                            │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐             │ │
│  │  │  Input   │→ │  Update  │→ │  Render  │             │ │
│  │  └──────────┘  └──────────┘  └──────────┘             │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │  Scene   │  │  Player  │  │ Physics  │  │  Camera  │   │
│  │ Manager  │  │          │  │  Engine  │  │          │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                UI System                              │   │
│  │  ┌────────┐  ┌────────┐  ┌────────┐  ┌────────┐    │   │
│  │  │  HUD   │  │ Menus  │  │ Alerts │  │  Info  │    │   │
│  │  └────────┘  └────────┘  └────────┘  └────────┘    │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ postMessage
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Worker Thread                           │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Stats Engine Worker                      │   │
│  │  • Entity management                                  │   │
│  │  • Stat calculations                                  │   │
│  │  • History tracking                                   │   │
│  │  • Event generation                                   │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Core Systems

### 1. Game Loop (`engine/core/Game.js`)

The central coordinator that:
- Manages the game lifecycle (init, start, pause, resume)
- Runs the main update/render loop
- Coordinates all subsystems
- Tracks performance metrics (FPS, delta time)

**Key Methods:**
- `init()` - Initialize all systems
- `start()` - Begin the game loop
- `update(deltaTime)` - Update game state
- `render()` - Render the scene
- `handleResize()` - Handle window resize

### 2. Renderer (`engine/core/Renderer.js`)

WebGL rendering with optimizations:
- Limited pixel ratio for performance
- Configurable shadow quality
- Tone mapping for better visuals
- Automatic frustum culling

**Optimizations:**
- No anti-aliasing (performance)
- Soft shadows (PCF)
- Pixel ratio capped at 1.5

### 3. Scene Manager (`engine/core/SceneManager.js`)

Manages the 3D scene:
- Environment setup (lights, fog, sky)
- Object addition/removal
- Global scene properties

**Features:**
- Dynamic lighting (ambient + directional + hemisphere)
- Distance fog for performance
- Shadow casting management

### 4. Input Manager (`engine/core/InputManager.js`)

Handles all user input:
- Keyboard (WASD, Space, Shift)
- Mouse (movement, buttons)
- Pointer lock for FPS-style controls

**State Tracking:**
- Key states (pressed/released)
- Mouse delta (for camera rotation)
- Pointer lock status

### 5. Player (`engine/core/Player.js`)

Player character controller:
- Movement (walk, run, jump)
- Animation state machine
- Stamina system
- Position and velocity tracking

**State Management:**
- Position, rotation, velocity
- Animation states (idle, walk, run, jump)
- Stats (health, stamina)
- Ground detection

### 6. Third Person Camera (`engine/core/ThirdPersonCamera.js`)

Camera system that:
- Follows player smoothly
- Rotates based on mouse input
- Maintains distance and height
- Handles vertical angle clamping

**Features:**
- Smooth interpolation
- Configurable offset
- Mouse sensitivity
- Look-at target

### 7. Physics Engine (`engine/core/PhysicsEngine.js`)

Custom physics implementation:
- Ground collision detection
- Wall/obstacle collision
- Simple collision response
- Gravity simulation

**Collision Detection:**
- Raycasting for ground
- AABB for walls
- Bounding box calculations

### 8. Stats Engine (`stats/`)

Distributed stats system with worker thread:

**Client (`StatsEngineClient.js`):**
- Interface for main thread
- Entity registration
- Stat updates
- Message passing

**Worker (`StatsEngineWorker.js`):**
- Stat calculations
- History tracking
- Event generation
- Derived stat computation

**Benefits:**
- Non-blocking calculations
- Better performance
- Scalable architecture

### 9. Level System (`levels/Level.js`)

Procedural level generation:
- Terrain creation
- Object placement
- Collision mesh generation
- Dynamic content

**Features:**
- Procedural textures
- Low-poly models
- Optimized geometry
- Collision groups

### 10. UI System (`interfaces/UI.js`)

User interface management:
- HUD updates
- Loading screens
- Notifications
- Messages

**Components:**
- Stats panel
- Controls info
- Loading bar
- Dynamic messages

## Data Flow

### Input → Update → Render Pipeline

```
1. Input Collection
   ┌─────────────────┐
   │ InputManager    │
   │ - Keyboard      │
   │ - Mouse         │
   │ - Pointer Lock  │
   └────────┬────────┘
            │
            ▼
2. State Update
   ┌─────────────────┐
   │ Player Update   │
   │ - Movement      │
   │ - Animation     │
   │ - Stats         │
   └────────┬────────┘
            │
            ▼
   ┌─────────────────┐
   │ Physics Update  │
   │ - Collisions    │
   │ - Forces        │
   │ - Resolution    │
   └────────┬────────┘
            │
            ▼
   ┌─────────────────┐
   │ Camera Update   │
   │ - Follow player │
   │ - Rotation      │
   │ - Smoothing     │
   └────────┬────────┘
            │
            ▼
3. Rendering
   ┌─────────────────┐
   │ Scene Render    │
   │ - Draw calls    │
   │ - Shadows       │
   │ - Post-process  │
   └────────┬────────┘
            │
            ▼
   ┌─────────────────┐
   │ UI Render       │
   │ - HUD           │
   │ - Overlays      │
   │ - Messages      │
   └─────────────────┘
```

### Stats Engine Data Flow

```
Main Thread                          Worker Thread
─────────────                        ─────────────

Player updates stats
    │
    ├─ Update local copy
    │
    └─ postMessage ───────────────► Receive update
                                            │
                                            ├─ Calculate derived stats
                                            │
                                            ├─ Check for events
                                            │
                                            └─ Store history
                                            
                                    postMessage
Receive calculated stats ◄──────────────────┘
    │
    └─ Update UI
```

## Performance Optimizations

### 1. Rendering
- Low poly counts
- Texture atlasing
- Instancing (where applicable)
- Frustum culling (automatic)
- Distance fog (hides far objects)
- Limited shadows

### 2. Physics
- Simple collision shapes
- Spatial partitioning (future)
- Early exits
- Limited raycasts

### 3. Multithreading
- Stats calculations in worker
- Non-blocking updates
- Message batching

### 4. Memory
- Object pooling (future)
- Geometry reuse
- Texture sharing
- Efficient data structures

## Extension Points

### Adding New Systems

1. **Create system class** in appropriate directory
2. **Initialize in Game.js** during `init()`
3. **Update in game loop** if needed
4. **Connect to existing systems** via dependency injection

### Adding New Entities

1. **Create entity class** (e.g., `Enemy.js`)
2. **Implement required interface:**
   - `init()` - Setup
   - `update(deltaTime)` - Update logic
   - `destroy()` - Cleanup
3. **Register with physics engine**
4. **Register with stats engine**

### Adding New UI Elements

1. **Add HTML structure** in `index.html`
2. **Add styling** in `<style>` tag
3. **Add UI methods** in `interfaces/UI.js`
4. **Call from game loop** or events

## Best Practices

### Performance
- Profile before optimizing
- Measure impact of changes
- Keep update logic simple
- Avoid garbage creation in loops

### Code Organization
- One class per file
- Clear naming conventions
- Dependency injection over globals
- Interface segregation

### Modularity
- Loose coupling between systems
- Clear system boundaries
- Event-driven communication
- Composable components

## Future Enhancements

### Short Term
- Sound system
- Particle effects
- More animations
- Additional levels

### Medium Term
- Networking (multiplayer)
- Save/load system
- Achievement system
- Dialog system

### Long Term
- Mobile support
- VR support
- Level editor
- Mod support

## Testing Strategy

### Unit Tests
- Individual system logic
- Math utilities
- Helper functions

### Integration Tests
- System interactions
- Game loop flow
- Input → Update → Render

### Performance Tests
- FPS benchmarks
- Memory profiling
- Load testing

## Dependencies

### External
- **Three.js** (v0.160.0) - 3D rendering library

### Browser APIs
- **WebGL** - 3D graphics
- **Web Workers** - Multithreading
- **Canvas API** - Texture generation
- **Pointer Lock API** - Mouse capture
- **Performance API** - Timing

## Build & Deploy

### Development
```bash
npm run dev    # Start dev server
```

### Production
- Serve static files
- No build step needed (ES modules)
- CDN for Three.js
- Gzip compression recommended

## Troubleshooting

### Common Issues
1. **Worker not loading** - Check CORS/MIME types
2. **Low FPS** - Reduce shadow quality
3. **Controls not working** - Check pointer lock
4. **Objects not colliding** - Verify collider registration

### Debug Tools
- Browser DevTools
- Three.js Inspector
- Performance profiler
- Console logging

## Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [WebGL Fundamentals](https://webglfundamentals.org/)
- [Game Programming Patterns](https://gameprogrammingpatterns.com/)

