// Stats Engine Worker
// Runs on a separate thread for performance-intensive calculations

class StatsEngine {
    constructor() {
        this.entities = new Map();
    }
    
    registerEntity(entityId, stats) {
        this.entities.set(entityId, {
            id: entityId,
            stats: { ...stats },
            history: [],
            calculations: {}
        });
    }
    
    updateEntity(entityId, updates, timestamp) {
        const entity = this.entities.get(entityId);
        if (!entity) return null;
        
        // Apply updates
        Object.assign(entity.stats, updates);
        
        // Add to history for analytics
        entity.history.push({
            timestamp,
            stats: { ...entity.stats }
        });
        
        // Keep only last 100 entries
        if (entity.history.length > 100) {
            entity.history.shift();
        }
        
        // Perform calculations
        this.calculateDerivedStats(entity);
        
        // Check for events (e.g., health reaching 0)
        this.checkEvents(entity);
        
        return entity.stats;
    }
    
    calculateDerivedStats(entity) {
        // Calculate derived statistics
        const stats = entity.stats;
        
        // Health percentage
        if (stats.health !== undefined && stats.maxHealth !== undefined) {
            stats.healthPercent = (stats.health / stats.maxHealth) * 100;
        }
        
        // Stamina percentage
        if (stats.stamina !== undefined && stats.maxStamina !== undefined) {
            stats.staminaPercent = (stats.stamina / stats.maxStamina) * 100;
        }
        
        // Speed magnitude
        if (stats.velocity) {
            stats.speedMagnitude = Math.sqrt(
                stats.velocity.x ** 2 + 
                stats.velocity.y ** 2 + 
                stats.velocity.z ** 2
            );
        }
        
        // Calculate average stats over history
        if (entity.history.length > 0) {
            const recentHistory = entity.history.slice(-10);
            let avgSpeed = 0;
            
            recentHistory.forEach(entry => {
                if (entry.stats.velocity) {
                    const speed = Math.sqrt(
                        entry.stats.velocity.x ** 2 + 
                        entry.stats.velocity.z ** 2
                    );
                    avgSpeed += speed;
                }
            });
            
            stats.averageSpeed = avgSpeed / recentHistory.length;
        }
        
        // Store calculations
        entity.calculations = {
            lastCalculated: performance.now()
        };
    }
    
    checkEvents(entity) {
        const stats = entity.stats;
        
        // Check for low health
        if (stats.healthPercent !== undefined && stats.healthPercent < 20 && stats.healthPercent > 0) {
            this.sendEvent('low_health', {
                entityId: entity.id,
                health: stats.health
            });
        }
        
        // Check for depleted stamina
        if (stats.staminaPercent !== undefined && stats.staminaPercent === 0) {
            this.sendEvent('stamina_depleted', {
                entityId: entity.id
            });
        }
    }
    
    sendEvent(eventType, data) {
        // Events are sent back to main thread
        self.postMessage({
            type: 'event',
            data: {
                eventType,
                ...data
            }
        });
    }
    
    getEntityStats(entityId) {
        const entity = this.entities.get(entityId);
        return entity ? entity.stats : null;
    }
}

// Initialize the stats engine
const statsEngine = new StatsEngine();

// Handle messages from main thread
self.onmessage = function(e) {
    const { id, type, data } = e.data;
    
    let result = null;
    
    switch (type) {
        case 'register':
            statsEngine.registerEntity(data.entityId, data.stats);
            result = { success: true };
            break;
            
        case 'update':
            result = statsEngine.updateEntity(
                data.entityId,
                data.updates,
                data.timestamp
            );
            
            // Send calculated stats back
            if (result) {
                self.postMessage({
                    id,
                    type: 'stats_calculated',
                    data: {
                        entityId: data.entityId,
                        stats: result
                    }
                });
            }
            break;
            
        case 'get':
            result = statsEngine.getEntityStats(data.entityId);
            break;
    }
    
    // Send response
    self.postMessage({
        id,
        type: 'response',
        data: result
    });
};

console.log('Stats Engine Worker started');

