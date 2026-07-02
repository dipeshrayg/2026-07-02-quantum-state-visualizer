// Bloch Sphere rendering and UI interactivity

// Initialize Three.js essentials
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;

// Add renderer to the DOM
let canvasContainer;
let blochSphere; // Main sphere
let stateVector; // Quantum state vector (arrow)

function initializeBlochSphere(canvas) {
    canvasContainer = document.getElementById('canvasContainer');
    canvasContainer.appendChild(renderer.domElement);

    // Camera settings
    camera.position.set(0, 0, 5);

    // Lights for PBR rendering
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(3, 3, 3);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Create Bloch Sphere
    const sphereGeometry = new THREE.SphereGeometry(1, 64, 64);
    const sphereMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x004e92,
        emissive: 0x001122,
        metalness: 0.6,
        roughness: 0.4,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
    });
    blochSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(blochSphere);

    // Draw axes
    drawAxes();

    // Create state vector (arrow)
    const arrowGeometry = new THREE.CylinderGeometry(0.02, 0.02, 1, 32);
    const arrowMaterial = new THREE.MeshStandardMaterial({ color: 0xffff00 });
    stateVector = new THREE.Mesh(arrowGeometry, arrowMaterial);
    stateVector.position.set(0, 0.5, 0);
    stateVector.rotation.z = Math.PI / 2; // Initial pointing along +Z axis
    scene.add(stateVector);

    // Start rendering loop
    animate();
}

// Function to draw X, Y, Z axes
class InteractiveAxes {
    constructor(scene, length = 1.5, color = 0xff0000) {
        this.scene = scene;
        this.axes = new THREE.AxesHelper(length);
        this.scene.add(this.axes);
        this.addLabel('X', 1.75, 0, 0, color);
        this.addLabel('Y', 0, 1.75, 0, color);
        this.addLabel('Z', 0, 0, 1.75, color);
    }

    addLabel(text, x, y, z, color) {
        const loader = new THREE.FontLoader();
        loader.load('https://threejs.org/examples/fonts/helvetiker_regular.typeface.json', (font) => {
            const geometry = new THREE.TextGeometry(text, {
                font: font,
                size: 0.2,
                height: 0.05
            });
            const material = new THREE.MeshBasicMaterial({ color });

            const textMesh = new THREE.Mesh(geometry, material);
            textMesh.position.set(x, y, z);
            this.scene.add(textMesh);
        });
    }
}

// Rendering loop
function animate() {
    requestAnimationFrame(animate);

    // Rotate state vector for a basic animation
    stateVector.rotation.z += 0.01; // Simple rotation effect

    // Add rotation animation to camera for dynamic view
    camera.position.x = 5 * Math.sin(Date.now() * 0.001);
    camera.position.z = 5 * Math.cos(Date.now() * 0.001);
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

// Update Bloch Sphere based on selected quantum gate
function updateGateEffects(gate) {
    const gateEffects = {
        'x': [0, Math.PI, 0],
        'y': [0, Math.PI / 2, Math.PI / 2],
        'z': [0, 0, Math.PI],
        'h': [Math.PI / 4, Math.PI / 4, 0],
        's': [0, Math.PI / 2, 0],
        't': [0, Math.PI / 4, 0],
        'cz': [0, 0, -Math.PI / 4],
        'reset': [0, 0, 0]
    };

    const rotations = gateEffects[gate] || [0, 0, 0];
    stateVector.rotation.set(rotations[0], rotations[1], rotations[2]);

    renderer.render(scene, camera);
}

// Handle user input for quantum gates
function handleUserInput(gate) {
    updateGateEffects(gate);
}

// Draw X, Y, Z axes
function drawAxes() {
    new InteractiveAxes(scene);
}