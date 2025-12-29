/**
 * Shared canvas utilities for geometry application
 */

/**
 * Snap coordinates to grid
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 * @param {number} gridSize - Grid cell size
 * @returns {{x: number, y: number}} - Snapped coordinates
 */
function snapToGrid(x, y, gridSize) {
    return {
        x: Math.round(x / gridSize) * gridSize,
        y: Math.round(y / gridSize) * gridSize
    };
}

/**
 * Draw grid on canvas
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {number} width - Canvas width
 * @param {number} height - Canvas height
 * @param {number} gridSize - Grid cell size
 * @param {string} color - Grid line color (default: '#b0b0b0')
 */
function drawGrid(ctx, width, height, gridSize, color = '#b0b0b0') {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;

    for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }

    for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
}

/**
 * Draw a line on canvas
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {number} x1 - Start X
 * @param {number} y1 - Start Y
 * @param {number} x2 - End X
 * @param {number} y2 - End Y
 * @param {string} color - Line color
 * @param {number} lineWidth - Line width (default: 3)
 */
function drawLine(ctx, x1, y1, x2, y2, color, lineWidth = 3) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
}

/**
 * Draw a vertex circle with letter label
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 * @param {string} label - Letter label
 * @param {string} fillColor - Circle fill color (default: '#ffc107')
 * @param {string} strokeColor - Circle stroke color (default: '#e0a800')
 */
function drawVertex(ctx, x, y, label, fillColor = '#ffc107', strokeColor = '#e0a800') {
    // Draw circle
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw letter
    ctx.fillStyle = '#000';
    ctx.font = 'bold 14px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x, y);
}

/**
 * Draw a preview line (dashed) with endpoint dots
 * @param {CanvasRenderingContext2D} ctx - Canvas context
 * @param {number} x1 - Start X
 * @param {number} y1 - Start Y
 * @param {number} x2 - End X
 * @param {number} y2 - End Y
 * @param {string} color - Line color
 */
function drawPreviewLine(ctx, x1, y1, x2, y2, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw endpoint dots
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x1, y1, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x2, y2, 5, 0, Math.PI * 2);
    ctx.fill();
}

/**
 * Get mouse or touch position relative to canvas
 * @param {MouseEvent|TouchEvent} e - Mouse or touch event
 * @param {HTMLCanvasElement} canvas - Canvas element
 * @returns {{x: number, y: number}} - Position coordinates
 */
function getMousePos(e, canvas) {
    const rect = canvas.getBoundingClientRect();

    // Handle touch events
    if (e.touches && e.touches.length > 0) {
        return {
            x: e.touches[0].clientX - rect.left,
            y: e.touches[0].clientY - rect.top
        };
    }
    // Handle touchend/touchcancel events (use changedTouches)
    if (e.changedTouches && e.changedTouches.length > 0) {
        return {
            x: e.changedTouches[0].clientX - rect.left,
            y: e.changedTouches[0].clientY - rect.top
        };
    }

    // Handle mouse events
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
}

// Export for Node.js (testing)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { snapToGrid, drawGrid, drawLine, drawVertex, drawPreviewLine, getMousePos };
}
