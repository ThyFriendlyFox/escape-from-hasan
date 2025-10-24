# Troubleshooting Guide

## Game Stuck on Loading Screen

### Step 1: Check Browser Console

1. Open browser developer tools (Press **F12**)
2. Go to the **Console** tab
3. Look for error messages

The console will now show detailed loading steps:
- "Starting game initialization..."
- "UI initialized"
- "Creating renderer..."
- "Creating scene..."
- etc.

**Find where it stops** and check the error message.

---

## Common Issues & Solutions

### Issue 1: Three.js CDN Not Loading

**Symptoms:**
- Console error: "Failed to resolve module specifier 'three'"
- Loading progress stays at 10-30%

**Solution:**
```bash
# Check your internet connection
# Three.js loads from: cdn.jsdelivr.net

# Alternative: Download Three.js locally
# 1. Download from: https://threejs.org/
# 2. Place in project root
# 3. Update importmap in index.html
```

### Issue 2: Web Worker Error

**Symptoms:**
- Console warning: "Stats Worker Error"
- Game should still work (worker is optional)

**Solution:**
This is usually not critical. The worker will fail gracefully and use main thread instead.

If it bothers you, comment out the worker:
```javascript
// In engine/core/Game.js, line ~55:
// Comment out or modify:
this.statsEngine = new StatsEngineClient();
// this.statsEngine.worker = null; // Force disable worker
await this.statsEngine.init();
```

### Issue 3: CORS / Server Issues

**Symptoms:**
- Console error: "Cross-Origin Request Blocked"
- "Module not found" errors

**Solution A - Use http-server:**
```bash
npm install
npm run dev
```

**Solution B - Use Python:**
```bash
python3 -m http.server 8080
```

**Solution C - Use PHP:**
```bash
php -S localhost:8080
```

**IMPORTANT:** Don't open index.html directly (file:// won't work)

### Issue 4: WebGL Not Supported

**Symptoms:**
- Console error: "WebGL not supported"
- Black screen

**Solution:**
1. Update your graphics drivers
2. Enable WebGL in browser settings
3. Try a different browser (Chrome/Firefox recommended)
4. Test at: https://get.webgl.org/

### Issue 5: JavaScript Errors

**Symptoms:**
- Console shows red errors
- Loading stops at specific point

**Common fixes:**

**A. Syntax Error:**
- Check the file mentioned in error
- Look for typos or missing brackets

**B. Import Error:**
- Verify file paths are correct
- Check file exists
- Ensure capitalization matches

**C. Three.js Version:**
The game uses Three.js v0.160.0. If there's a version mismatch:
```html
<!-- In index.html, verify this line: -->
"three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
```

---

## Debug Mode

Enable detailed logging:

```javascript
// Add to top of engine/main.js:
import { Logger } from './utils/Logger.js';
Logger.setLevel(Logger.LogLevel.DEBUG);
```

---

## Performance Issues

### Low FPS (below 30)

**Quick Fix #1 - Disable Shadows:**
```javascript
// engine/core/Renderer.js, line ~20:
this.renderer.shadowMap.enabled = false;
```

**Quick Fix #2 - Reduce Shadow Quality:**
```javascript
// engine/core/SceneManager.js, line ~23:
directionalLight.shadow.mapSize.width = 512;  // Was 1024
directionalLight.shadow.mapSize.height = 512;
```

**Quick Fix #3 - Use Performance Preset:**
```javascript
// In engine/main.js, add after imports:
import { applyPerformancePreset } from './config/GameConfig.js';
applyPerformancePreset('low'); // or 'medium'
```

---

## Clean Start

If nothing works, try a clean restart:

```bash
# 1. Stop any running servers (Ctrl+C)

# 2. Clear browser cache
# Chrome: Ctrl+Shift+Delete, clear cache

# 3. Close all browser tabs

# 4. Restart server
npm run dev

# 5. Open in new incognito window
# This ensures no caching issues
```

---

## Browser-Specific Issues

### Safari
- May have issues with Web Workers
- Solution: Workers will auto-disable, game continues

### Firefox
- Usually works great
- If issues, check about:config for WebGL settings

### Chrome
- Best compatibility
- Check chrome://gpu for WebGL status

### Edge
- Modern Edge (Chromium-based) works well
- Old Edge not supported

---

## Still Not Working?

### Get More Info:

1. **Check Console Log:**
   - Copy all console messages
   - Look for the LAST message before it stops

2. **Check Network Tab:**
   - F12 → Network tab
   - Reload page
   - See if any files fail to load (red)

3. **Check Application Tab:**
   - F12 → Application tab
   - Check for service worker issues

### Common Error Messages:

**"Cannot read property of undefined"**
- Check initialization order
- Verify all files loaded correctly

**"Module specifier 'three' could not be resolved"**
- Check internet connection
- Verify CDN is accessible

**"Failed to fetch dynamically imported module"**
- Check server is running
- Verify file paths

---

## Manual Test

Create a simple test file to verify Three.js works:

```html
<!-- test.html -->
<!DOCTYPE html>
<html>
<head>
    <title>Three.js Test</title>
</head>
<body>
    <script type="importmap">
        {
            "imports": {
                "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js"
            }
        }
    </script>
    <script type="module">
        import * as THREE from 'three';
        console.log('Three.js loaded:', THREE.REVISION);
        document.body.innerHTML = '<h1>Three.js works! Version: ' + THREE.REVISION + '</h1>';
    </script>
</body>
</html>
```

If this works, the issue is in the game code. If not, it's a setup issue.

---

## Need More Help?

Include this info when asking for help:

1. **Browser & Version:** (e.g., Chrome 120)
2. **Operating System:** (e.g., Windows 11, macOS 14)
3. **Console Errors:** (copy/paste from console)
4. **Last Log Message:** (what's the last thing logged?)
5. **Network Tab:** (any failed requests?)

---

## Quick Checklist

Before asking for help, verify:

- [ ] Using a local server (not file://)
- [ ] Browser console is open (F12)
- [ ] Internet connection working
- [ ] Server running on http://localhost:8080
- [ ] WebGL supported (test at get.webgl.org)
- [ ] No ad blockers blocking CDN
- [ ] Browser is up to date
- [ ] Tried in incognito mode
- [ ] Checked for typos if you modified code

---

## Contact Info

- Check browser console first
- Review error messages carefully
- Google the specific error
- Check Three.js documentation if it's a Three.js error

