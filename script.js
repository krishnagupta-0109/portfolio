import * as THREE from 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.module.js';

let scene, camera, renderer, particles, particleSystem;

// Init function to set up the 3D scene
function init() {
    // Scene setup
    scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0d0d1a, 0.0007);

    // Camera setup
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 1000);
    camera.position.z = 500;

    // Renderer setup
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Add the renderer's canvas to the HTML document
    document.getElementById('threejs-background').appendChild(renderer.domElement);

    // Create a particle geometry
    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    const colors = [];
    const colorPalette = [
        new THREE.Color(0x00e0ff), // Cyan
        new THREE.Color(0xff00e0), // Magenta
        new THREE.Color(0xff9900), // Orange
        new THREE.Color(0xffffff),  // White
        new THREE.Color(0xccff00), // Lime
        new THREE.Color(0x6600ff), // Violet
    ];

    // Create 20,000 random particles with varied colors
    for (let i = 0; i < 20000; i++) {
        vertices.push(
            THREE.MathUtils.randFloatSpread(2000), // x
            THREE.MathUtils.randFloatSpread(2000), // y
            THREE.MathUtils.randFloatSpread(2000)  // z
        );
        const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        colors.push(color.r, color.g, color.b);
    }

    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

    // Particle material with a glowing effect and pulsing size
    const material = new THREE.PointsMaterial({
        size: 1.5,
        transparent: true,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
        opacity: 0.8,
        vertexColors: true // Enable vertex colors
    });
    
    // Create the particle system
    particleSystem = new THREE.Points(geometry, material);
    scene.add(particleSystem);

    // Event listener for window resize to maintain responsiveness
    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Animation loop
let t = 0;
function animate() {
    requestAnimationFrame(animate);

    // Rotate the particle system slightly and dynamically
    t += 0.005;
    particleSystem.rotation.x += Math.sin(t * 0.1) * 0.0005;
    particleSystem.rotation.y += Math.cos(t * 0.15) * 0.0005;

    // Make the particle size pulse for a playful effect
    const pulseFactor = 1.0 + Math.sin(t * 5) * 0.2;
    particleSystem.material.size = 1.5 * pulseFactor;

    // Move the camera forward and add a subtle floating effect
    camera.position.z -= 0.5;
    camera.position.y = Math.sin(t * 0.5) * 5;
    camera.position.x = Math.cos(t * 0.3) * 5;


    // Reset camera position for a seamless loop
    if (camera.position.z < -500) {
        camera.position.z = 500;
    }

    renderer.render(scene, camera);
}

// Start the animation when the window loads
window.onload = function () {
    init();
    animate();
}
