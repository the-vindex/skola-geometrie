/**
 * Generic undo/redo history manager
 */

/**
 * Create a history manager for undo/redo functionality
 * @param {Object} options - Configuration options
 * @param {Function} options.getState - Function that returns current state object
 * @param {Function} options.setState - Function that receives state object and applies it
 * @param {Function} options.onUpdate - Called after undo/redo (e.g., to redraw canvas)
 * @param {string} options.undoBtnId - ID of undo button (default: 'undoBtn')
 * @param {string} options.redoBtnId - ID of redo button (default: 'redoBtn')
 * @param {number} options.maxHistory - Maximum history size (default: 50)
 * @returns {Object} - History manager with push, undo, redo methods
 */
function createHistoryManager(options) {
    const {
        getState,
        setState,
        onUpdate,
        undoBtnId = 'undoBtn',
        redoBtnId = 'redoBtn',
        maxHistory = 50
    } = options;

    let history = [];
    let historyIndex = -1;

    function updateButtons() {
        const undoBtn = document.getElementById(undoBtnId);
        const redoBtn = document.getElementById(redoBtnId);
        if (undoBtn) undoBtn.disabled = historyIndex <= 0;
        if (redoBtn) redoBtn.disabled = historyIndex >= history.length - 1;
    }

    function push() {
        // Remove any redo states
        history = history.slice(0, historyIndex + 1);
        // Add current state (deep copy)
        history.push(JSON.parse(JSON.stringify(getState())));
        // Limit history size
        if (history.length > maxHistory) {
            history.shift();
        } else {
            historyIndex++;
        }
        updateButtons();
    }

    function undo() {
        if (historyIndex > 0) {
            historyIndex--;
            restore();
        }
    }

    function redo() {
        if (historyIndex < history.length - 1) {
            historyIndex++;
            restore();
        }
    }

    function restore() {
        const state = JSON.parse(JSON.stringify(history[historyIndex]));
        setState(state);
        if (onUpdate) onUpdate();
        updateButtons();
    }

    function clear() {
        history = [];
        historyIndex = -1;
        updateButtons();
    }

    return {
        push,
        undo,
        redo,
        clear,
        updateButtons
    };
}

// Export for Node.js (testing)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { createHistoryManager };
}
