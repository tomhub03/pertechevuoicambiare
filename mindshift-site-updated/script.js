// 3D Hero animation using Three.js
(() => {
    const canvas = document.getElementById('hero-canvas');
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 6;

    // Create torus knot geometry for dynamic feel
    const geometry = new THREE.TorusKnotGeometry(1.3, 0.4, 100, 16);
    const material = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.3,
        roughness: 0.2,
        emissive: new THREE.Color('#845EF7'),
        emissiveIntensity: 0.4
    });
    const knot = new THREE.Mesh(geometry, material);
    scene.add(knot);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);
    const pointLight1 = new THREE.PointLight(0xff8a5c, 1, 50);
    pointLight1.position.set(5, 5, 5);
    scene.add(pointLight1);
    const pointLight2 = new THREE.PointLight(0x00b8a9, 1, 50);
    pointLight2.position.set(-5, -5, 5);
    scene.add(pointLight2);

    function animate() {
        requestAnimationFrame(animate);
        // Rotate knot for continuous motion
        knot.rotation.x += 0.005;
        knot.rotation.y += 0.007;
        // Update renderer and camera aspect on resize
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.render(scene, camera);
    }
    animate();
})();

// Habits slider auto-scroll
(() => {
    const slider = document.querySelector('.habits-slider');
    let scrollPos = 0;
    const scrollStep = 220; // approximate width of each item including gap
    function autoScroll() {
        if (!slider) return;
        scrollPos += scrollStep;
        if (scrollPos > slider.scrollWidth - slider.clientWidth) {
            scrollPos = 0;
        }
        slider.scrollTo({ left: scrollPos, behavior: 'smooth' });
    }
    setInterval(autoScroll, 3500);
})();

// Countdown timer logic
(() => {
    const timerElement = document.getElementById('timer');
    let timeRemaining = 300; // 5 minutes in seconds
    function updateTimer() {
        const minutes = Math.floor(timeRemaining / 60);
        const seconds = timeRemaining % 60;
        timerElement.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        if (timeRemaining > 0) {
            timeRemaining--;
        } else {
            // Reset timer when finished for continuous urgency
            timeRemaining = 300;
        }
    }
    setInterval(updateTimer, 1000);
    updateTimer();
})();

// Buy button click handler
// Rimosso l'evento per il bottone di acquisto perché ora utilizziamo PayPal