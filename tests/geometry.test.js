/**
 * Unit tests for geometry.js
 * Run with: node tests/geometry.test.js
 */

const fs = require('fs');
const path = require('path');

// Load the geometry module
eval(fs.readFileSync(path.join(__dirname, '..', 'js', 'geometry.js'), 'utf8'));

// Test framework
let passed = 0;
let failed = 0;

function test(name, fn) {
    try {
        fn();
        passed++;
        console.log('\x1b[32m✓\x1b[0m', name);
    } catch (e) {
        failed++;
        console.log('\x1b[31m✗\x1b[0m', name);
        console.log('  ', e.message.replace(/\n/g, '\n   '));
    }
}

function assertEquals(actual, expected, message = '') {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        throw new Error(`${message}\nOčekáváno: ${JSON.stringify(expected)}\nSkutečnost: ${JSON.stringify(actual)}`);
    }
}

// ============ TESTS ============

let vertices = [];

test('Čtverec ABCD - začíná od A (levý dolní)', () => {
    vertices = [
        { x: 100, y: 200 },  // A - levý dolní
        { x: 100, y: 100 },  // B - levý horní
        { x: 200, y: 100 },  // C - pravý horní
        { x: 200, y: 200 }   // D - pravý dolní
    ];
    const result = sortVerticesCounterClockwise([0, 1, 2, 3], vertices);
    if (result[0] !== 0) {
        throw new Error(`Mělo by začínat od A (index 0)\nSkutečnost: ${indicesToLetters(result)}`);
    }
});

test('Trojúhelník EFG - začíná od G (nejblíž levému dolnímu rohu)', () => {
    vertices = [
        { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 },
        { x: 440, y: 280 },  // E - nahoře
        { x: 560, y: 420 },  // F - vpravo dole
        { x: 360, y: 400 }   // G - vlevo dole
    ];
    const result = sortVerticesCounterClockwise([4, 5, 6], vertices);
    if (result[0] !== 6) {
        throw new Error(`Mělo by začínat od G (index 6)\nSkutečnost: ${indicesToLetters(result)}`);
    }
});

test('Trojúhelník EFG - směr proti hodinovým ručičkám (GFE)', () => {
    vertices = [
        { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 },
        { x: 440, y: 280 },  // E - nahoře
        { x: 560, y: 420 },  // F - vpravo dole
        { x: 360, y: 400 }   // G - vlevo dole
    ];
    const result = sortVerticesCounterClockwise([4, 5, 6], vertices);
    // Od G proti směru hodinových ručiček: G -> F -> E (vnitřek obrazce je vlevo)
    assertEquals(indicesToLetters(result), 'GFE', 'Trojúhelník by měl být GFE');
});

test('Čtverec ABCD - směr proti hodinovým ručičkám (ADCB)', () => {
    vertices = [
        { x: 100, y: 200 },  // A - levý dolní
        { x: 100, y: 100 },  // B - levý horní
        { x: 200, y: 100 },  // C - pravý horní
        { x: 200, y: 200 }   // D - pravý dolní
    ];
    const result = sortVerticesCounterClockwise([0, 1, 2, 3], vertices);
    // Od A proti směru hodinových ručiček: A -> D -> C -> B
    assertEquals(indicesToLetters(result), 'ADCB', 'Čtverec by měl být ADCB');
});

test('Trojúhelník s vrcholem dole - začíná od spodního vrcholu', () => {
    vertices = [
        { x: 200, y: 300 },  // A - dole (špička)
        { x: 100, y: 100 },  // B - vlevo nahoře
        { x: 300, y: 100 }   // C - vpravo nahoře
    ];
    const result = sortVerticesCounterClockwise([0, 1, 2], vertices);
    if (result[0] !== 0) {
        throw new Error(`Mělo by začínat od A (index 0)\nSkutečnost: ${indicesToLetters(result)}`);
    }
});

test('Rovnostranný trojúhelník - správný levý dolní', () => {
    vertices = [
        { x: 200, y: 100 },  // A - nahoře
        { x: 100, y: 273 },  // B - vlevo dole
        { x: 300, y: 273 }   // C - vpravo dole
    ];
    const result = sortVerticesCounterClockwise([0, 1, 2], vertices);
    // B je vlevo dole (min X při max Y)
    if (result[0] !== 1) {
        throw new Error(`Mělo by začínat od B (index 1)\nSkutečnost: ${indicesToLetters(result)}`);
    }
});

// ============ SUMMARY ============
console.log('');
console.log('='.repeat(40));
const total = passed + failed;
if (failed === 0) {
    console.log(`\x1b[32m✓ Všechny testy prošly (${passed}/${total})\x1b[0m`);
} else {
    console.log(`\x1b[31m✗ Některé testy selhaly (${passed}/${total} prošlo, ${failed} selhalo)\x1b[0m`);
}

process.exit(failed > 0 ? 1 : 0);
