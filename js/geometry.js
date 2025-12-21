/**
 * Shared geometry utilities for the educational geometry application
 */

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Sort vertices counter-clockwise starting from bottom-left vertex
 * @param {number[]} vertexIndices - Array of vertex indices to sort
 * @param {Array<{x: number, y: number}>} vertices - Array of all vertices with coordinates
 * @returns {number[]} - Sorted vertex indices
 */
function sortVerticesCounterClockwise(vertexIndices, vertices) {
    const verts = vertexIndices.map(i => ({ index: i, ...vertices[i] }));

    // Find bounding box
    const minX = Math.min(...verts.map(v => v.x));
    const maxY = Math.max(...verts.map(v => v.y));

    // Find vertex closest to bottom-left corner of bounding box
    let bottomLeftIdx = 0;
    let minDist = Infinity;
    for (let i = 0; i < verts.length; i++) {
        const dist = Math.sqrt((verts[i].x - minX) ** 2 + (verts[i].y - maxY) ** 2);
        if (dist < minDist) {
            minDist = dist;
            bottomLeftIdx = i;
        }
    }

    // Rotate to start from bottom-left (keep original cycle order from edges)
    const rotated = [...verts.slice(bottomLeftIdx), ...verts.slice(0, bottomLeftIdx)];

    // Calculate signed area to determine winding direction
    // Signed area = 0.5 * Σ(x_i * y_{i+1} - x_{i+1} * y_i)
    let signedArea = 0;
    for (let i = 0; i < rotated.length; i++) {
        const curr = rotated[i];
        const next = rotated[(i + 1) % rotated.length];
        signedArea += (curr.x * next.y - next.x * curr.y);
    }

    // In canvas coordinates (Y grows down):
    // signedArea > 0 means CW in real world
    // signedArea < 0 means CCW in real world
    // We want CCW, so reverse if signedArea > 0
    if (signedArea > 0) {
        const reversed = [rotated[0], ...rotated.slice(1).reverse()];
        return reversed.map(v => v.index);
    }

    return rotated.map(v => v.index);
}

/**
 * Convert vertex indices to letter names
 * @param {number[]} indices - Array of vertex indices
 * @returns {string} - Concatenated letters
 */
function indicesToLetters(indices) {
    return indices.map(i => letters[i]).join('');
}

// Export for use as ES module (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { letters, sortVerticesCounterClockwise, indicesToLetters };
}
