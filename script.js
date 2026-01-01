// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    
    setTimeout(() => {
        cursorFollower.style.left = e.clientX + 'px';
        cursorFollower.style.top = e.clientY + 'px';
    }, 100);
});

document.querySelectorAll('a, button, .btn, .project-card, .skill-item, .contact-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
        cursorFollower.style.transform = 'scale(1.5)';
        cursorFollower.style.borderColor = '#f093fb';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursorFollower.style.transform = 'scale(1)';
        cursorFollower.style.borderColor = '#00d4ff';
    });
});

// Three.js Scene Setup
const canvas = document.getElementById('webgl');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Enhanced Galaxy Parameters
const galaxyParams = {
    count: 20000,
    size: 0.015,
    radius: 6,
    branches: 6,
    spin: 1.2,
    randomness: 0.4,
    randomnessPower: 3,
    insideColor: '#00d4ff',
    outsideColor: '#b14aed'
};

// Create Galaxy
let galaxyGeometry = null;
let galaxyMaterial = null;
let galaxyPoints = null;

function generateGalaxy() {
    if (galaxyPoints !== null) {
        galaxyGeometry.dispose();
        galaxyMaterial.dispose();
        scene.remove(galaxyPoints);
    }

    galaxyGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(galaxyParams.count * 3);
    const colors = new Float32Array(galaxyParams.count * 3);
    const scales = new Float32Array(galaxyParams.count);

    const colorInside = new THREE.Color(galaxyParams.insideColor);
    const colorOutside = new THREE.Color(galaxyParams.outsideColor);

    for (let i = 0; i < galaxyParams.count; i++) {
        const i3 = i * 3;
        const radius = Math.random() * galaxyParams.radius;
        const spinAngle = radius * galaxyParams.spin;
        const branchAngle = (i % galaxyParams.branches) / galaxyParams.branches * Math.PI * 2;

        const randomX = Math.pow(Math.random(), galaxyParams.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * galaxyParams.randomness * radius;
        const randomY = Math.pow(Math.random(), galaxyParams.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * galaxyParams.randomness * radius * 0.5;
        const randomZ = Math.pow(Math.random(), galaxyParams.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * galaxyParams.randomness * radius;

        positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
        positions[i3 + 1] = randomY;
        positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

        const mixedColor = colorInside.clone();
        mixedColor.lerp(colorOutside, radius / galaxyParams.radius);

        colors[i3] = mixedColor.r;
        colors[i3 + 1] = mixedColor.g;
        colors[i3 + 2] = mixedColor.b;

        scales[i] = Math.random();
    }

    galaxyGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    galaxyGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    galaxyGeometry.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));

    galaxyMaterial = new THREE.PointsMaterial({
        size: galaxyParams.size,
        sizeAttenuation: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
        transparent: true
    });

    galaxyPoints = new THREE.Points(galaxyGeometry, galaxyMaterial);
    scene.add(galaxyPoints);
}

generateGalaxy();

// Background Stars with varying sizes
const starsGeometry = new THREE.BufferGeometry();
const starsCount = 8000;
const starsPositions = new Float32Array(starsCount * 3);
const starsSizes = new Float32Array(starsCount);

for (let i = 0; i < starsCount; i++) {
    const i3 = i * 3;
    starsPositions[i3] = (Math.random() - 0.5) * 150;
    starsPositions[i3 + 1] = (Math.random() - 0.5) * 150;
    starsPositions[i3 + 2] = (Math.random() - 0.5) * 150;
    starsSizes[i] = Math.random() * 2;
}

starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));

const starsMaterial = new THREE.PointsMaterial({
    size: 0.08,
    sizeAttenuation: true,
    color: '#ffffff',
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending
});

const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

// Floating Particles (closer to camera)
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 200;
const particlesPositions = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount; i++) {
    const i3 = i * 3;
    particlesPositions[i3] = (Math.random() - 0.5) * 20;
    particlesPositions[i3 + 1] = (Math.random() - 0.5) * 20;
    particlesPositions[i3 + 2] = (Math.random() - 0.5) * 10;
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(particlesPositions, 3));

const particlesMaterial = new THREE.PointsMaterial({
    size: 0.05,
    sizeAttenuation: true,
    color: '#00d4ff',
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

// Enhanced Nebula Clouds
function createNebula(color, position, size, particleCount = 800) {
    const nebulaGeometry = new THREE.BufferGeometry();
    const nebulaPositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const r = size * Math.cbrt(Math.random());

        nebulaPositions[i3] = position.x + r * Math.sin(phi) * Math.cos(theta);
        nebulaPositions[i3 + 1] = position.y + r * Math.sin(phi) * Math.sin(theta);
        nebulaPositions[i3 + 2] = position.z + r * Math.cos(phi);
    }

    nebulaGeometry.setAttribute('position', new THREE.BufferAttribute(nebulaPositions, 3));

    const nebulaMaterial = new THREE.PointsMaterial({
        size: 0.2,
        sizeAttenuation: true,
        color: color,
        transparent: true,
        opacity: 0.25,
        blending: THREE.AdditiveBlending
    });

    return new THREE.Points(nebulaGeometry, nebulaMaterial);
}

const nebula1 = createNebula('#00d4ff', { x: -6, y: 3, z: -12 }, 4, 1000);
const nebula2 = createNebula('#b14aed', { x: 6, y: -2, z: -10 }, 3.5, 800);
const nebula3 = createNebula('#f093fb', { x: 0, y: 4, z: -18 }, 5, 1200);
const nebula4 = createNebula('#ff2d92', { x: -4, y: -3, z: -15 }, 3, 600);

scene.add(nebula1, nebula2, nebula3, nebula4);

// Camera Position
camera.position.z = 10;
camera.position.y = 2;

// Mouse Movement
let mouseX = 0;
let mouseY = 0;
let targetX = 0;
let targetY = 0;

document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
});

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Animations Timeline
const heroTl = gsap.timeline({ delay: 0.5 });

heroTl
    .to('.hero-badge', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    })
    .to('.title-word', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.4')
    .to('.title-name', {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    }, '-=0.5')
    .to('.title-cursor', {
        opacity: 1,
        duration: 0.1
    }, '-=0.5')
    .to('.subtitle', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.6')
    .to('.hero-cta', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5')
    .to('.hero-stats', {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.5')
    .to('.scroll-indicator', {
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out'
    }, '-=0.3');

// Counter Animation
const statNumbers = document.querySelectorAll('.stat-number');
statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-count'));
    gsap.to(stat, {
        scrollTrigger: {
            trigger: stat,
            start: 'top 90%'
        },
        innerText: target,
        duration: 2,
        snap: { innerText: 1 },
        ease: 'power2.out'
    });
});

// Section Animations
const sections = document.querySelectorAll('.section:not(.hero)');
sections.forEach((section) => {
    gsap.from(section.querySelector('.section-header'), {
        scrollTrigger: {
            trigger: section,
            start: 'top 80%'
        },
        opacity: 0,
        x: -50,
        duration: 1,
        ease: 'power3.out'
    });
});

// About Section Animation
gsap.from('.about-text', {
    scrollTrigger: {
        trigger: '.about-container',
        start: 'top 70%'
    },
    opacity: 0,
    x: -50,
    duration: 1,
    ease: 'power3.out'
});

gsap.from('.skills-container', {
    scrollTrigger: {
        trigger: '.about-container',
        start: 'top 70%'
    },
    opacity: 0,
    x: 50,
    duration: 1,
    ease: 'power3.out'
});

// Skill Bars Animation
const skillBars = document.querySelectorAll('.skill-progress');
skillBars.forEach(bar => {
    const progress = bar.getAttribute('data-progress');
    gsap.to(bar, {
        scrollTrigger: {
            trigger: bar,
            start: 'top 90%'
        },
        width: progress + '%',
        duration: 1.5,
        ease: 'power3.out'
    });
});

// Experience Timeline Animation
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((item, index) => {
    gsap.from(item, {
        scrollTrigger: {
            trigger: item,
            start: 'top 85%'
        },
        opacity: 0,
        x: -50,
        duration: 1,
        delay: index * 0.3,
        ease: 'power3.out'
    });
    
    const highlights = item.querySelectorAll('.timeline-highlights li');
    highlights.forEach((highlight, hIndex) => {
        gsap.from(highlight, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%'
            },
            opacity: 0,
            x: -30,
            duration: 0.6,
            delay: 0.5 + (hIndex * 0.15),
            ease: 'power3.out'
        });
    });
    
    const techTags = item.querySelectorAll('.tech-tag');
    techTags.forEach((tag, tIndex) => {
        gsap.from(tag, {
            scrollTrigger: {
                trigger: item,
                start: 'top 80%'
            },
            opacity: 0,
            scale: 0.8,
            duration: 0.4,
            delay: 0.8 + (tIndex * 0.1),
            ease: 'back.out(1.7)'
        });
    });
});

// Achievements Cards Animation
const achievementCards = document.querySelectorAll('.achievement-card');
achievementCards.forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 90%'
        },
        opacity: 0,
        y: 80,
        rotationY: 15,
        duration: 1,
        delay: index * 0.2,
        ease: 'power3.out'
    });
    
    const stats = card.querySelectorAll('.achievement-stat');
    stats.forEach((stat, sIndex) => {
        gsap.from(stat, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%'
            },
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: 0.6 + (sIndex * 0.15),
            ease: 'power3.out'
        });
    });
});

// Project Cards Animation
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 85%'
        },
        opacity: 0,
        y: 80,
        rotation: 5,
        duration: 1,
        delay: index * 0.15,
        ease: 'power3.out'
    });
});

// Contact Section Animation
gsap.from('.contact-badge', {
    scrollTrigger: {
        trigger: '.contact-wrapper',
        start: 'top 80%'
    },
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: 'power3.out'
});

gsap.from('.contact-title', {
    scrollTrigger: {
        trigger: '.contact-wrapper',
        start: 'top 80%'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 0.2,
    ease: 'power3.out'
});

gsap.from('.contact-description', {
    scrollTrigger: {
        trigger: '.contact-wrapper',
        start: 'top 80%'
    },
    opacity: 0,
    y: 20,
    duration: 0.6,
    delay: 0.3,
    ease: 'power3.out'
});

const infoCards = document.querySelectorAll('.info-card');
infoCards.forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: 'top 90%'
        },
        opacity: 0,
        x: -30,
        duration: 0.6,
        delay: index * 0.15,
        ease: 'power3.out'
    });
});

gsap.from('.contact-card-main', {
    scrollTrigger: {
        trigger: '.contact-card-main',
        start: 'top 85%'
    },
    opacity: 0,
    x: 50,
    duration: 1,
    ease: 'power3.out'
});

const socialLinkCards = document.querySelectorAll('.social-link-card');
socialLinkCards.forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: '.contact-card-main',
            start: 'top 80%'
        },
        opacity: 0,
        x: 30,
        duration: 0.6,
        delay: 0.4 + (index * 0.15),
        ease: 'power3.out'
    });
});

gsap.from('.contact-cta', {
    scrollTrigger: {
        trigger: '.contact-cta',
        start: 'top 90%'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power3.out'
});

// Scroll-based Camera Movement
gsap.to(camera.position, {
    scrollTrigger: {
        trigger: '.content',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5
    },
    z: 4,
    y: -2
});

gsap.to(camera.rotation, {
    scrollTrigger: {
        trigger: '.content',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.5
    },
    x: 0.4
});

// Galaxy Rotation on Scroll
gsap.to(galaxyPoints.rotation, {
    scrollTrigger: {
        trigger: '.content',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2
    },
    y: Math.PI * 2
});

// Nav Background on Scroll
gsap.to('.nav', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    background: 'rgba(10, 10, 15, 0.95)',
    backdropFilter: 'blur(10px)',
    duration: 0.3
});

// Animation Loop
const clock = new THREE.Clock();

function animate() {
    const elapsedTime = clock.getElapsedTime();

    // Rotate Galaxy
    if (galaxyPoints) {
        galaxyPoints.rotation.y += 0.0003;
    }

    // Rotate Stars
    stars.rotation.y = elapsedTime * 0.015;
    stars.rotation.x = elapsedTime * 0.008;

    // Floating Particles Animation
    particles.rotation.y = elapsedTime * 0.05;
    particles.position.y = Math.sin(elapsedTime * 0.5) * 0.5;

    // Nebula Animation
    nebula1.rotation.y = elapsedTime * 0.02;
    nebula1.rotation.z = Math.sin(elapsedTime * 0.3) * 0.1;
    nebula2.rotation.y = -elapsedTime * 0.015;
    nebula2.rotation.x = Math.cos(elapsedTime * 0.2) * 0.1;
    nebula3.rotation.z = elapsedTime * 0.01;
    nebula4.rotation.y = elapsedTime * 0.025;

    // Mouse Parallax
    targetX = mouseX * 0.2;
    targetY = mouseY * 0.2;

    galaxyPoints.rotation.x += (targetY * 0.5 - galaxyPoints.rotation.x) * 0.02;
    galaxyPoints.rotation.z += (targetX * 0.5 - galaxyPoints.rotation.z) * 0.02;

    particles.rotation.x += (targetY - particles.rotation.x) * 0.05;
    particles.rotation.z += (targetX - particles.rotation.z) * 0.05;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}

animate();

// Resize Handler
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Smooth Scroll for Nav Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        gsap.to(window, {
            duration: 1.5,
            scrollTo: target,
            ease: 'power3.inOut'
        });
    });
});

// Project Card Tilt Effect
projectCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        
        const glow = card.querySelector('.project-glow');
        glow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0, 212, 255, 0.15) 0%, transparent 70%)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});
