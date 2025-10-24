/**
 * Logger Utility
 * Centralized logging with levels and formatting
 */

export class Logger {
    static LogLevel = {
        DEBUG: 0,
        INFO: 1,
        WARN: 2,
        ERROR: 3,
        NONE: 4
    };
    
    static currentLevel = Logger.LogLevel.INFO;
    static enableTimestamps = true;
    static enableColors = true;
    
    static colors = {
        debug: '#999',
        info: '#00f',
        warn: '#f90',
        error: '#f00'
    };
    
    /**
     * Set the minimum log level
     */
    static setLevel(level) {
        this.currentLevel = level;
    }
    
    /**
     * Format log message with timestamp
     */
    static formatMessage(level, message, ...args) {
        const timestamp = this.enableTimestamps 
            ? `[${new Date().toLocaleTimeString()}]` 
            : '';
        
        return [timestamp, `[${level.toUpperCase()}]`, message, ...args];
    }
    
    /**
     * Debug level logging
     */
    static debug(message, ...args) {
        if (this.currentLevel <= this.LogLevel.DEBUG) {
            const formatted = this.formatMessage('debug', message, ...args);
            if (this.enableColors) {
                console.log(`%c${formatted[0]} ${formatted[1]}`, `color: ${this.colors.debug}`, ...formatted.slice(2));
            } else {
                console.log(...formatted);
            }
        }
    }
    
    /**
     * Info level logging
     */
    static info(message, ...args) {
        if (this.currentLevel <= this.LogLevel.INFO) {
            const formatted = this.formatMessage('info', message, ...args);
            if (this.enableColors) {
                console.log(`%c${formatted[0]} ${formatted[1]}`, `color: ${this.colors.info}`, ...formatted.slice(2));
            } else {
                console.log(...formatted);
            }
        }
    }
    
    /**
     * Warning level logging
     */
    static warn(message, ...args) {
        if (this.currentLevel <= this.LogLevel.WARN) {
            const formatted = this.formatMessage('warn', message, ...args);
            if (this.enableColors) {
                console.warn(`%c${formatted[0]} ${formatted[1]}`, `color: ${this.colors.warn}`, ...formatted.slice(2));
            } else {
                console.warn(...formatted);
            }
        }
    }
    
    /**
     * Error level logging
     */
    static error(message, ...args) {
        if (this.currentLevel <= this.LogLevel.ERROR) {
            const formatted = this.formatMessage('error', message, ...args);
            if (this.enableColors) {
                console.error(`%c${formatted[0]} ${formatted[1]}`, `color: ${this.colors.error}`, ...formatted.slice(2));
            } else {
                console.error(...formatted);
            }
        }
    }
    
    /**
     * Log performance metrics
     */
    static performance(label, duration) {
        if (this.currentLevel <= this.LogLevel.DEBUG) {
            this.debug(`Performance: ${label} took ${duration.toFixed(2)}ms`);
        }
    }
    
    /**
     * Start a performance timer
     */
    static startTimer(label) {
        if (this.currentLevel <= this.LogLevel.DEBUG) {
            console.time(label);
        }
    }
    
    /**
     * End a performance timer
     */
    static endTimer(label) {
        if (this.currentLevel <= this.LogLevel.DEBUG) {
            console.timeEnd(label);
        }
    }
    
    /**
     * Group related logs
     */
    static group(label) {
        if (this.currentLevel <= this.LogLevel.INFO) {
            console.group(label);
        }
    }
    
    /**
     * End a log group
     */
    static groupEnd() {
        if (this.currentLevel <= this.LogLevel.INFO) {
            console.groupEnd();
        }
    }
    
    /**
     * Log a table (for debugging data)
     */
    static table(data) {
        if (this.currentLevel <= this.LogLevel.DEBUG) {
            console.table(data);
        }
    }
}

// Example usage:
// Logger.setLevel(Logger.LogLevel.DEBUG);
// Logger.debug('This is a debug message');
// Logger.info('Game initialized');
// Logger.warn('Low FPS detected');
// Logger.error('Failed to load asset');

