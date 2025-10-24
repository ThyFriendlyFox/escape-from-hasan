export class InputManager {
    constructor(canvas) {
        this.canvas = canvas;
        
        // Keyboard state
        this.keys = {};
        
        // Mouse state
        this.mouse = {
            x: 0,
            y: 0,
            deltaX: 0,
            deltaY: 0,
            buttons: {}
        };
        
        // Pointer lock state
        this.isPointerLocked = false;
        
        // Bind event handlers
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Keyboard events
        window.addEventListener('keydown', this.onKeyDown.bind(this));
        window.addEventListener('keyup', this.onKeyUp.bind(this));
        
        // Mouse events
        this.canvas.addEventListener('click', this.requestPointerLock.bind(this));
        document.addEventListener('pointerlockchange', this.onPointerLockChange.bind(this));
        document.addEventListener('mousemove', this.onMouseMove.bind(this));
        document.addEventListener('mousedown', this.onMouseDown.bind(this));
        document.addEventListener('mouseup', this.onMouseUp.bind(this));
        
        // Prevent context menu
        this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    
    onKeyDown(event) {
        this.keys[event.code] = true;
    }
    
    onKeyUp(event) {
        this.keys[event.code] = false;
    }
    
    onMouseMove(event) {
        if (this.isPointerLocked) {
            this.mouse.deltaX = event.movementX || 0;
            this.mouse.deltaY = event.movementY || 0;
        }
    }
    
    onMouseDown(event) {
        this.mouse.buttons[event.button] = true;
    }
    
    onMouseUp(event) {
        this.mouse.buttons[event.button] = false;
    }
    
    requestPointerLock() {
        this.canvas.requestPointerLock();
    }
    
    onPointerLockChange() {
        this.isPointerLocked = document.pointerLockElement === this.canvas;
    }
    
    getState() {
        const state = {
            // Movement keys
            forward: this.keys['KeyW'] || false,
            backward: this.keys['KeyS'] || false,
            left: this.keys['KeyA'] || false,
            right: this.keys['KeyD'] || false,
            
            // Action keys
            jump: this.keys['Space'] || false,
            sprint: this.keys['ShiftLeft'] || this.keys['ShiftRight'] || false,
            
            // Mouse
            mouseDeltaX: this.mouse.deltaX,
            mouseDeltaY: this.mouse.deltaY,
            mouseLeft: this.mouse.buttons[0] || false,
            mouseRight: this.mouse.buttons[2] || false,
            
            // Pointer lock
            isPointerLocked: this.isPointerLocked
        };
        
        // Reset mouse delta after reading
        this.mouse.deltaX = 0;
        this.mouse.deltaY = 0;
        
        return state;
    }
    
    destroy() {
        window.removeEventListener('keydown', this.onKeyDown);
        window.removeEventListener('keyup', this.onKeyUp);
        document.removeEventListener('mousemove', this.onMouseMove);
        document.removeEventListener('mousedown', this.onMouseDown);
        document.removeEventListener('mouseup', this.onMouseUp);
        document.removeEventListener('pointerlockchange', this.onPointerLockChange);
    }
}

