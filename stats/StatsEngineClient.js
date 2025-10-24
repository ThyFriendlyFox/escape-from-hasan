export class StatsEngineClient {
    constructor() {
        this.worker = null;
        this.entities = new Map();
        this.workerSupported = typeof Worker !== 'undefined';
        this.messageId = 0;
        this.pendingMessages = new Map();
    }
    
    async init() {
        if (this.workerSupported) {
            try {
                // Create worker for stats calculations
                // Try to create the worker, but don't fail if it doesn't work
                this.worker = new Worker('./stats/StatsEngineWorker.js', { type: 'module' });
                
                // Set up message handler
                this.worker.onmessage = (e) => {
                    this.handleWorkerMessage(e.data);
                };
                
                this.worker.onerror = (error) => {
                    console.warn('Stats Worker Error (falling back to main thread):', error.message || error);
                    this.workerSupported = false;
                    if (this.worker) {
                        this.worker.terminate();
                        this.worker = null;
                    }
                };
                
                console.log('Stats Engine Worker initialized');
            } catch (error) {
                console.warn('Failed to initialize Stats Worker, falling back to main thread:', error.message || error);
                this.workerSupported = false;
                this.worker = null;
            }
        } else {
            console.warn('Web Workers not supported, stats calculations will run on main thread');
        }
        
        // Always resolve successfully - worker is optional
        return Promise.resolve();
    }
    
    registerEntity(entityId, initialStats) {
        const entity = {
            id: entityId,
            stats: { ...initialStats },
            lastUpdate: performance.now()
        };
        
        this.entities.set(entityId, entity);
        
        if (this.workerSupported && this.worker) {
            this.sendToWorker('register', {
                entityId,
                stats: initialStats
            });
        }
    }
    
    updateEntity(entityId, updates) {
        const entity = this.entities.get(entityId);
        if (!entity) return;
        
        // Update local copy
        Object.assign(entity.stats, updates);
        entity.lastUpdate = performance.now();
        
        // Send to worker for processing
        if (this.workerSupported && this.worker) {
            this.sendToWorker('update', {
                entityId,
                updates,
                timestamp: entity.lastUpdate
            });
        } else {
            // Process on main thread
            this.processStatsMainThread(entityId, updates);
        }
    }
    
    getEntityStats(entityId) {
        const entity = this.entities.get(entityId);
        return entity ? { ...entity.stats } : null;
    }
    
    sendToWorker(type, data) {
        if (!this.worker) return;
        
        const messageId = this.messageId++;
        const message = {
            id: messageId,
            type,
            data
        };
        
        this.worker.postMessage(message);
        
        return new Promise((resolve) => {
            this.pendingMessages.set(messageId, resolve);
        });
    }
    
    handleWorkerMessage(message) {
        const { id, type, data } = message;
        
        // Handle response to pending message
        if (this.pendingMessages.has(id)) {
            const resolve = this.pendingMessages.get(id);
            resolve(data);
            this.pendingMessages.delete(id);
            return;
        }
        
        // Handle worker-initiated messages
        switch (type) {
            case 'stats_calculated':
                this.handleStatsCalculated(data);
                break;
            case 'event':
                this.handleStatsEvent(data);
                break;
        }
    }
    
    handleStatsCalculated(data) {
        const { entityId, stats } = data;
        const entity = this.entities.get(entityId);
        if (entity) {
            Object.assign(entity.stats, stats);
        }
    }
    
    handleStatsEvent(data) {
        // Handle events from the stats engine (e.g., level up, achievement unlocked)
        console.log('Stats Event:', data);
    }
    
    processStatsMainThread(entityId, updates) {
        // Fallback for when worker is not available
        // Simple stat calculations on main thread
        const entity = this.entities.get(entityId);
        if (!entity) return;
        
        // Example: clamp health and stamina
        if (updates.health !== undefined) {
            entity.stats.health = Math.max(0, Math.min(entity.stats.maxHealth || 100, updates.health));
        }
        
        if (updates.stamina !== undefined) {
            entity.stats.stamina = Math.max(0, Math.min(entity.stats.maxStamina || 100, updates.stamina));
        }
    }
    
    destroy() {
        if (this.worker) {
            this.worker.terminate();
            this.worker = null;
        }
        this.entities.clear();
        this.pendingMessages.clear();
    }
}

