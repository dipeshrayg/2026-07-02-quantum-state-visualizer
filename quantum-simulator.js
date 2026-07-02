// Quantum State Simulator

// Define the quantum state and gate operations
const quantumState = {
    real: 1, // Real part of the state (|0 amplitude)
    imaginary: 0 // Imaginary part of the state (|1 amplitude)
};

/**
 * Quantum Gates: Represented as 2x2 matrices
 */
const quantumGates = {
    x: [
        [0, 1],
        [1, 0]
    ],
    y: [
        [0, -1],
        [1, 0]
    ],
    z: [
        [1, 0],
        [0, -1]
    ],
    h: [
        [1 / Math.sqrt(2), 1 / Math.sqrt(2)],
        [1 / Math.sqrt(2), -1 / Math.sqrt(2)]
    ],
    s: [
        [1, 0],
        [0, Math.cos(Math.PI / 2)]
    ],
    t: [
        [1, 0],
        [0, Math.cos(Math.PI / 4)]
    ],
    cz: [
        [1, 0, 0, 0],
        [0, 1, 0, 0],
        [0, 0, 1, 0],
        [0, 0, 0, -1]
    ]
};

/**
 * Resets the quantum state to its default value.
 */
function resetQuantumState() {
    quantumState.real = 1;
    quantumState.imaginary = 0;
    console.log(`Quantum state reset:`, quantumState);
}

/**
 * Apply a quantum gate to the current state.
 * @param {string} gate - The gate to apply (e.g., 'x', 'y', 'z', 'h').
 */
function applyQuantumGate(gate) {
    if (!quantumGates[gate]) {
        console.error(`Invalid quantum gate: ${gate}`);
        return;
    }

    const gateMatrix = quantumGates[gate];
    const newState = {
        real: 0,
        imaginary: 0
    };

    // Matrix multiplication for the state transformation
    if (gateMatrix.length === 2) { // Single qubit gate
        newState.real = gateMatrix[0][0] * quantumState.real + gateMatrix[0][1] * quantumState.imaginary;
        newState.imaginary = gateMatrix[1][0] * quantumState.real + gateMatrix[1][1] * quantumState.imaginary;
    } else {
        console.warn("Multi-qubit operations not implemented in this version.");
    }

    // Update the quantum state
    quantumState.real = newState.real;
    quantumState.imaginary = newState.imaginary;

    console.log(`New quantum state after ${gate} gate:`, quantumState);
}

/**
 * Compute the time evolution of the quantum state (placeholder for more advanced operations).
 * @param {number} time - The time value for the evolution (in arbitrary units).
 */
function computeStateEvolution(time) {
    // Example: Simple rotation around the Z-axis over time
    const angle = time * Math.PI;
    const newState = {
        real: quantumState.real * Math.cos(angle) - quantumState.imaginary * Math.sin(angle),
        imaginary: quantumState.real * Math.sin(angle) + quantumState.imaginary * Math.cos(angle)
    };

    // Update the quantum state
    quantumState.real = newState.real;
    quantumState.imaginary = newState.imaginary;

    console.log(`Quantum state after evolution:`, quantumState);
}