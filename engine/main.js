import { Game } from './core/Game.js';
import { UI } from '../interfaces/UI.js';

// Initialize the game
let game;
let ui;

async function init() {
    try {
        console.log('Starting game initialization...');
        
        // Create UI manager
        ui = new UI();
        ui.updateLoadingProgress(10);
        console.log('UI initialized');
        
        // Create and initialize game
        game = new Game(document.getElementById('canvas'));
        ui.updateLoadingProgress(30);
        console.log('Game object created');
        
        await game.init();
        ui.updateLoadingProgress(100);
        console.log('Game initialized successfully');
        
        // Hide loading screen after a short delay
        setTimeout(() => {
            console.log('Starting game...');
            console.log('Hiding loading screen...');
            ui.hideLoadingScreen();
            console.log('Loading screen should be hidden now');
            game.start();
            
            // Extra safety - make sure it's really hidden
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.style.display = 'none';
                console.log('Forcefully hid loading screen');
            }
        }, 500);
        
        // Setup stats update loop
        setUpStatsUpdates();
        
    } catch (error) {
        console.error('Failed to initialize game:', error);
        console.error('Error stack:', error.stack);
        
        // Show error to user
        document.getElementById('loading-screen').innerHTML = `
            <h1 style="color: #f44;">Error Loading Game</h1>
            <p style="color: #fff; margin: 20px; max-width: 600px;">
                ${error.message}<br><br>
                Check the browser console (F12) for details.
            </p>
        `;
    }
}

function setUpStatsUpdates() {
    setInterval(() => {
        if (game && game.player) {
            const stats = game.player.getStats();
            ui.updateStats(stats);
            ui.updateFPS(game.fps);
        }
    }, 100);
}

// Handle window resize
window.addEventListener('resize', () => {
    if (game) {
        game.handleResize();
    }
});

// Handle visibility change (pause when tab is hidden)
document.addEventListener('visibilitychange', () => {
    if (game) {
        if (document.hidden) {
            game.pause();
        } else {
            game.resume();
        }
    }
});

// Start the game
init();

