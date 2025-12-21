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

/**
 * Check if a point lies on a line segment
 * @param {number} px - Point x coordinate
 * @param {number} py - Point y coordinate
 * @param {number} x1 - Segment start x
 * @param {number} y1 - Segment start y
 * @param {number} x2 - Segment end x
 * @param {number} y2 - Segment end y
 * @param {number} eps - Tolerance for floating point comparison
 * @returns {boolean} - True if point lies on segment
 */
function pointOnSegment(px, py, x1, y1, x2, y2, eps = 1) {
    // Check if point is collinear with segment (cross product ≈ 0)
    const cross = (px - x1) * (y2 - y1) - (py - y1) * (x2 - x1);
    if (Math.abs(cross) > eps * Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1)) {
        return false;
    }

    // Check if point is within segment bounds
    const minX = Math.min(x1, x2) - eps;
    const maxX = Math.max(x1, x2) + eps;
    const minY = Math.min(y1, y2) - eps;
    const maxY = Math.max(y1, y2) + eps;

    return px >= minX && px <= maxX && py >= minY && py <= maxY;
}

/**
 * Check if a segment lies on an edge (is part of the edge)
 * @param {{x1: number, y1: number, x2: number, y2: number}} segment - The segment to check
 * @param {{x: number, y: number}} v1 - First vertex of edge
 * @param {{x: number, y: number}} v2 - Second vertex of edge
 * @param {number} eps - Tolerance for floating point comparison
 * @returns {boolean} - True if segment lies on edge
 */
function segmentLiesOnEdge(segment, v1, v2, eps = 10) {
    // Both endpoints of the segment must lie on the edge
    const p1OnEdge = pointOnSegment(segment.x1, segment.y1, v1.x, v1.y, v2.x, v2.y, eps);
    const p2OnEdge = pointOnSegment(segment.x2, segment.y2, v1.x, v1.y, v2.x, v2.y, eps);

    return p1OnEdge && p2OnEdge;
}

// Export for use as ES module (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { letters, sortVerticesCounterClockwise, indicesToLetters, pointOnSegment, segmentLiesOnEdge };
}
