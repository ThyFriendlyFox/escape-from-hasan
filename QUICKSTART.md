# Quick Start Guide

Get up and running with Escape From Hasan in under 5 minutes!

## ⚡ Fastest Way to Play

### Option 1: Using npm (Recommended)

```bash
# 1. Install dependencies
npm install

# 2. Start the game
npm run dev

# 3. Open browser
# Navigate to: http://localhost:8080
```

### Option 2: Using Python

```bash
# Python 3
python -m http.server 8080

# Then open: http://localhost:8080
```

### Option 3: Using PHP

```bash
php -S localhost:8080

# Then open: http://localhost:8080
```

### Option 4: Any other local server

Use your favorite local server tool to serve the directory.

**Important:** You need a local server due to ES6 module restrictions in browsers.

## 🎮 First Time Playing

1. **Click the game canvas** - This locks your pointer for mouse look
2. **Use WASD** to move around
3. **Hold Shift** while moving to sprint (watch your stamina!)
4. **Press Space** to jump
5. **Move your mouse** to look around
6. **Press Escape** to release pointer lock

## 📊 Understanding the HUD

**Top Left Panel:**
- **Health**: Your current health (100 max)
- **Stamina**: Depletes when sprinting, regenerates when walking/idle
- **Speed**: Current movement speed
- **Position**: Your XYZ coordinates in the world
- **FPS**: Frames per second (performance indicator)

**Bottom Left:**
- Control scheme reference

## 🗺️ Exploring the World

The initial level includes:
- **Trees** - Navigate around them
- **Rocks** - Small obstacles
- **Buildings** - Larger structures to explore
- **Ground terrain** - Procedurally textured

Try to:
- Sprint around the entire map
- Jump on rocks
- Navigate between trees
- Explore behind buildings

## ⚙️ Performance Tips

### If experiencing low FPS:

1. **Edit `engine/core/Renderer.js`:**
   ```javascript
   // Change this line:
   this.renderer.shadowMap.enabled = true;
   // To:
   this.renderer.shadowMap.enabled = false;
   ```

2. **Edit `engine/core/SceneManager.js`:**
   ```javascript
   // Change shadow map size:
   directionalLight.shadow.mapSize.width = 512;  // Lower = faster
   directionalLight.shadow.mapSize.height = 512;
   ```

3. **Edit `engine/core/Renderer.js`:**
   ```javascript
   // Reduce pixel ratio further:
   this.renderer.setPixelRatio(1);  // Instead of 1.5
   ```

## 🔧 Customization Quick Tips

### Change Player Speed
`engine/core/Player.js` - Line ~28:
```javascript
this.moveSpeed = 5.0;  // Increase for faster movement
```

### Change Camera Distance
`engine/core/ThirdPersonCamera.js` - Line ~26:
```javascript
this.cameraDistance = 5;  // Increase to zoom out
```

### Change World Size
`levels/Level.js` - Line ~20:
```javascript
const groundSize = 200;  // Increase for bigger world
```

### Adjust Mouse Sensitivity
`engine/core/ThirdPersonCamera.js` - Line ~24:
```javascript
this.mouseSensitivity = 0.002;  // Lower = less sensitive
```

## 🐛 Troubleshooting

### Game doesn't start
**Issue:** Black screen or errors in console

**Solutions:**
1. Make sure you're using a local server (not opening file directly)
2. Check browser console (F12) for errors
3. Ensure browser supports WebGL (visit: https://get.webgl.org/)
4. Try in Chrome/Firefox/Edge (latest versions)

### Controls not working
**Issue:** Can't move or look around

**Solutions:**
1. Click on the game canvas to enable pointer lock
2. Check if another program is capturing keyboard input
3. Try refreshing the page (F5)

### Low FPS (below 30)
**Issue:** Choppy gameplay

**Solutions:**
1. Follow performance tips above
2. Close other browser tabs
3. Update graphics drivers
4. Try on a different device

### Worker errors
**Issue:** Stats engine worker fails to load

**Solutions:**
1. Check browser console for CORS errors
2. Ensure you're using a proper HTTP server
3. The game will still work (falls back to main thread)

### Character falls through floor
**Issue:** Player drops infinitely

**Solutions:**
1. This shouldn't happen, but if it does:
2. Refresh the page
3. Check browser console for physics errors

## 📱 Browser Compatibility

**Fully Supported:**
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+ (Mac/iOS)
- ✅ Opera 76+

**Required Features:**
- WebGL 2.0
- ES6 Modules
- Web Workers
- Pointer Lock API

**Check Support:**
- WebGL: https://get.webgl.org/
- ES6: https://caniuse.com/es6-module

## 🎯 What to Try First

1. **Sprint Circuit**: Sprint around the entire map edge
2. **Obstacle Course**: Jump over all the rocks
3. **Tree Slalom**: Weave between trees at full speed
4. **Building Tour**: Explore each building structure
5. **Stamina Challenge**: See how far you can sprint before stamina depletes

## 📖 Next Steps

After playing around:
1. Read `README.md` for full documentation
2. Check `ARCHITECTURE.md` to understand the code
3. Explore `assets/README.md` for asset creation
4. Modify files and see changes in real-time!

## 💡 Development Tips

**Live Reloading:**
- Use `npx http-server -c-1` to disable caching
- Changes reflect immediately on page refresh
- No build step required!

**Console Debugging:**
- Press F12 to open developer tools
- Check console for game logs
- Use `game` variable in console (if exposed)

**Hot Module Replacement:**
- Not available by default
- Just refresh the page to see changes
- Fast iteration cycle!

## 🎨 Make It Your Own

Try these modifications:
1. Change player colors in `assets/models/CharacterModel.js`
2. Add more trees in `levels/Level.js`
3. Create new building shapes
4. Modify the sky color in `engine/core/SceneManager.js`
5. Add new animations to the character

## 🤝 Getting Help

If you're stuck:
1. Check the browser console for errors
2. Read the error message carefully
3. Search for the error online
4. Check Three.js documentation
5. Review the code comments

## 🎉 You're Ready!

You now know enough to:
- ✅ Run the game
- ✅ Understand the controls
- ✅ Troubleshoot issues
- ✅ Make basic modifications
- ✅ Optimize performance

**Have fun exploring!** 🚀

