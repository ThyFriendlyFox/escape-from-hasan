/**
 * Math Utilities
 * Helper functions for common mathematical operations
 */

export class MathUtils {
    /**
     * Clamp a value between min and max
     */
    static clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }
    
    /**
     * Linear interpolation between two values
     */
    static lerp(start, end, t) {
        return start + (end - start) * t;
    }
    
    /**
     * Smooth step interpolation (ease in/out)
     */
    static smoothstep(start, end, t) {
        t = this.clamp((t - start) / (end - start), 0, 1);
        return t * t * (3 - 2 * t);
    }
    
    /**
     * Convert degrees to radians
     */
    static degToRad(degrees) {
        return degrees * (Math.PI / 180);
    }
    
    /**
     * Convert radians to degrees
     */
    static radToDeg(radians) {
        return radians * (180 / Math.PI);
    }
    
    /**
     * Calculate distance between two 2D points
     */
    static distance2D(x1, y1, x2, y2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    /**
     * Calculate distance between two 3D points
     */
    static distance3D(x1, y1, z1, x2, y2, z2) {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const dz = z2 - z1;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    }
    
    /**
     * Random number between min and max
     */
    static random(min, max) {
        return Math.random() * (max - min) + min;
    }
    
    /**
     * Random integer between min and max (inclusive)
     */
    static randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    /**
     * Random choice from array
     */
    static randomChoice(array) {
        return array[Math.floor(Math.random() * array.length)];
    }
    
    /**
     * Map a value from one range to another
     */
    static map(value, inMin, inMax, outMin, outMax) {
        return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
    }
    
    /**
     * Check if value is within range
     */
    static inRange(value, min, max) {
        return value >= min && value <= max;
    }
    
    /**
     * Round to specified decimal places
     */
    static roundTo(value, decimals) {
        const multiplier = Math.pow(10, decimals);
        return Math.round(value * multiplier) / multiplier;
    }
    
    /**
     * Normalize angle to 0-2π range
     */
    static normalizeAngle(angle) {
        while (angle < 0) angle += Math.PI * 2;
        while (angle >= Math.PI * 2) angle -= Math.PI * 2;
        return angle;
    }
    
    /**
     * Calculate angle between two 2D points
     */
    static angleBetween2D(x1, y1, x2, y2) {
        return Math.atan2(y2 - y1, x2 - x1);
    }
    
    /**
     * Check if two ranges overlap
     */
    static rangesOverlap(min1, max1, min2, max2) {
        return min1 <= max2 && min2 <= max1;
    }
    
    /**
     * Simple easing functions
     */
    static easing = {
        linear: (t) => t,
        
        easeInQuad: (t) => t * t,
        easeOutQuad: (t) => t * (2 - t),
        easeInOutQuad: (t) => t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t,
        
        easeInCubic: (t) => t * t * t,
        easeOutCubic: (t) => (--t) * t * t + 1,
        easeInOutCubic: (t) => t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
        
        easeInSine: (t) => 1 - Math.cos(t * Math.PI / 2),
        easeOutSine: (t) => Math.sin(t * Math.PI / 2),
        easeInOutSine: (t) => -(Math.cos(Math.PI * t) - 1) / 2
    };
    
    /**
     * Generate Perlin-like noise (simple implementation)
     */
    static simpleNoise(x, y) {
        const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        return n - Math.floor(n);
    }
    
    /**
     * Check if point is inside circle
     */
    static pointInCircle(px, py, cx, cy, radius) {
        return this.distance2D(px, py, cx, cy) <= radius;
    }
    
    /**
     * Check if point is inside rectangle
     */
    static pointInRect(px, py, rx, ry, width, height) {
        return px >= rx && px <= rx + width && py >= ry && py <= ry + height;
    }
}

