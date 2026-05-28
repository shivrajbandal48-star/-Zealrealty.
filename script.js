/* ========== ZEALREALTY — script.js ========== */

// ─── LOADER ────────────────────────────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    initAnimations();
  }, 2200);
});

// ─── CUSTOM CURSOR ─────────────────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateFollower() {
  fx += (mx - fx) * 0.1;
  fy += (my - fy) * 0.1;
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .service-card, .project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(2)';
    follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
    follower.style.borderColor = 'var(--gold)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.transform = 'translate(-50%, -50%) scale(1)';
    follower.style.borderColor = 'rgba(201,168,76,0.5)';
  });
});

// ─── NAVBAR ────────────────────────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile menu
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ─── THREE.JS HERO ─────────────────────────────────────────────────────────
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!window.THREE) return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x050505, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050505, 0.015);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
  camera.position.set(0, 15, 30);
  camera.lookAt(0, 0, 0);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
  scene.add(ambientLight);

  const goldLight = new THREE.PointLight(0xc9a84c, 2, 50);
  goldLight.position.set(0, 20, 0);
  scene.add(goldLight);

  const blueLight = new THREE.PointLight(0x4466ff, 1, 60);
  blueLight.position.set(-20, 15, -10);
  scene.add(blueLight);

  const whiteLight = new THREE.DirectionalLight(0xffffff, 0.5);
  whiteLight.position.set(10, 20, 10);
  scene.add(whiteLight);

  // Building materials
  const buildingMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a2e,
    roughness: 0.7,
    metalness: 0.3,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xc9a84c,
    roughness: 0.3,
    metalness: 0.8,
    emissive: 0xc9a84c,
    emissiveIntensity: 0.1,
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x223344,
    roughness: 0.1,
    metalness: 0.9,
    transparent: true,
    opacity: 0.7,
  });

  // City Buildings
  const buildings = [];
  const buildingConfigs = [
    { x: -18, z: -5, w: 4, h: 22, d: 4 },
    { x: -12, z: -8, w: 3, h: 15, d: 3 },
    { x: -22, z: 0, w: 5, h: 12, d: 5 },
    { x: -8, z: -12, w: 6, h: 28, d: 6 },
    { x: -3, z: -10, w: 4, h: 18, d: 4 },
    { x: 4, z: -14, w: 5, h: 35, d: 5 },
    { x: 10, z: -8, w: 4, h: 20, d: 4 },
    { x: 16, z: -6, w: 3, h: 14, d: 3 },
    { x: 20, z: -10, w: 6, h: 25, d: 6 },
    { x: 26, z: -4, w: 4, h: 18, d: 4 },
    { x: -26, z: -8, w: 3, h: 10, d: 3 },
    { x: 0, z: -18, w: 3, h: 32, d: 3 },
    { x: 8, z: 0, w: 2, h: 8, d: 2 },
    { x: -5, z: 2, w: 2, h: 6, d: 2 },
    { x: 14, z: 2, w: 2, h: 7, d: 2 },
    { x: -15, z: 2, w: 3, h: 9, d: 3 },
    { x: 24, z: -16, w: 4, h: 16, d: 4 },
    { x: -20, z: -15, w: 5, h: 20, d: 5 },
  ];

  buildingConfigs.forEach((cfg, i) => {
    const geo = new THREE.BoxGeometry(cfg.w, cfg.h, cfg.d);
    const mat = i % 4 === 0 ? glassMat.clone() : buildingMat.clone();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(cfg.x, cfg.h / 2 - 5, cfg.z);
    mesh.castShadow = true;
    scene.add(mesh);
    buildings.push(mesh);

    // Gold accent on top
    const topGeo = new THREE.BoxGeometry(cfg.w * 0.8, 0.3, cfg.d * 0.8);
    const topMesh = new THREE.Mesh(topGeo, goldMat);
    topMesh.position.set(cfg.x, cfg.h - 5, cfg.z);
    scene.add(topMesh);

    // Window rows (emissive planes)
    if (cfg.h > 12) {
      for (let wRow = 1; wRow < Math.floor(cfg.h / 3); wRow++) {
        const winGeo = new THREE.PlaneGeometry(cfg.w * 0.7, 0.4);
        const winMat = new THREE.MeshStandardMaterial({
          color: 0xffeeaa,
          emissive: 0xffdd66,
          emissiveIntensity: Math.random() * 0.5 + 0.2,
          transparent: true,
          opacity: 0.6,
        });
        const winMesh = new THREE.Mesh(winGeo, winMat);
        winMesh.position.set(cfg.x, wRow * 3 - 5, cfg.z + cfg.d / 2 + 0.01);
        scene.add(winMesh);
      }
    }
  });

  // Ground plane
  const groundGeo = new THREE.PlaneGeometry(200, 200);
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0x0a0a0a,
    roughness: 0.9,
    metalness: 0.1,
  });
  const ground = new THREE.Mesh(groundGeo, groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -5;
  scene.add(ground);

  // Grid lines on ground
  const gridHelper = new THREE.GridHelper(100, 50, 0xc9a84c, 0x1a1a1a);
  gridHelper.position.y = -4.9;
  gridHelper.material.opacity = 0.15;
  gridHelper.material.transparent = true;
  scene.add(gridHelper);

  // Floating particles
  const particleGeo = new THREE.BufferGeometry();
  const particleCount = 800;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 1] = Math.random() * 50;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60 - 10;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    size: 0.15,
    color: 0xc9a84c,
    transparent: true,
    opacity: 0.4,
    sizeAttenuation: true,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Animation
  let frame = 0;
  function animate() {
    requestAnimationFrame(animate);
    frame++;

    // Slow camera orbit
    camera.position.x = Math.sin(frame * 0.002) * 5;
    camera.position.z = 30 + Math.cos(frame * 0.001) * 3;
    camera.lookAt(0, 5, 0);

    // Gold light pulse
    goldLight.intensity = 1.5 + Math.sin(frame * 0.03) * 0.5;

    // Particles drift
    particles.rotation.y += 0.0002;

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ─── CITY MAP 3D (ABOUT SECTION) ───────────────────────────────────────────
function initCityMap() {
  const container = document.getElementById('cityMap');
  if (!container || !window.THREE) return;

  const w = container.offsetWidth;
  const h = container.offsetHeight;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
  camera.position.set(0, 10, 12);
  camera.lookAt(0, 0, 0);

  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(5, 10, 5);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, 0.4));

  const goldPt = new THREE.PointLight(0xc9a84c, 3, 30);
  goldPt.position.set(0, 8, 0);
  scene.add(goldPt);

  // Mini buildings for map
  const mapBuildings = [
    { x: -4, z: -4, h: 3 }, { x: -2, z: -3, h: 5 },
    { x: 0, z: -5, h: 7 }, { x: 2, z: -3, h: 4 },
    { x: 4, z: -4, h: 3 }, { x: -3, z: 0, h: 4 },
    { x: 0, z: 0, h: 6 }, { x: 3, z: 0, h: 3 },
    { x: -1, z: 2, h: 2 }, { x: 2, z: 2, h: 3 },
  ];

  mapBuildings.forEach((b, i) => {
    const geo = new THREE.BoxGeometry(1, b.h, 1);
    const mat = new THREE.MeshStandardMaterial({
      color: i % 3 === 0 ? 0xc9a84c : 0x2a2a4a,
      roughness: 0.5,
      metalness: 0.5,
      emissive: i % 3 === 0 ? 0xc9a84c : 0x111122,
      emissiveIntensity: 0.15,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(b.x, b.h / 2, b.z);
    scene.add(mesh);
  });

  // Roads
  const roadMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
  const road1 = new THREE.Mesh(new THREE.PlaneGeometry(12, 0.4), roadMat);
  road1.rotation.x = -Math.PI / 2;
  road1.position.set(0, 0.01, -1);
  scene.add(road1);
  const road2 = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 12), roadMat);
  road2.rotation.x = -Math.PI / 2;
  road2.position.set(-1, 0.01, -1);
  scene.add(road2);

  // Ground
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshStandardMaterial({ color: 0x0d0d1a, roughness: 0.9 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  scene.add(floor);

  // Pin marker
  const pinGeo = new THREE.SphereGeometry(0.4, 16, 16);
  const pinMat = new THREE.MeshStandardMaterial({
    color: 0xc9a84c, emissive: 0xc9a84c, emissiveIntensity: 0.8,
  });
  const pin = new THREE.Mesh(pinGeo, pinMat);
  pin.position.set(0, 7.5, 0);
  scene.add(pin);

  let t = 0;
  function renderMap() {
    requestAnimationFrame(renderMap);
    t++;
    scene.rotation.y += 0.003;
    pin.position.y = 7.5 + Math.sin(t * 0.05) * 0.3;
    goldPt.intensity = 2.5 + Math.sin(t * 0.04) * 0.5;
    renderer.render(scene, camera);
  }
  renderMap();
}

// ─── PARTICLES (CSS-based) ──────────────────────────────────────────────────
function initParticles() {
  const container = document.getElementById('particles');
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: 0;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      animation-duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 8}s;
    `;
    container.appendChild(p);
  }
}

// ─── REVEAL ON SCROLL ───────────────────────────────────────────────────────
function initReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(el => observer.observe(el));
}

// ─── COUNTER ANIMATION ──────────────────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('.counter[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        let current = 0;
        const increment = target / 60;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            entry.target.textContent = target;
            clearInterval(timer);
          } else {
            entry.target.textContent = Math.floor(current);
          }
        }, 30);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

// ─── PROJECTS TABS ──────────────────────────────────────────────────────────
function initProjectTabs() {
  const tabs = document.querySelectorAll('.tab-btn');
  const cards = document.querySelectorAll('.project-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const category = tab.dataset.tab;

      cards.forEach(card => {
        if (card.dataset.category === category) {
          card.style.display = 'block';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Default: show ongoing
  cards.forEach(card => {
    if (card.dataset.category !== 'ongoing') {
      card.style.display = 'none';
    }
  });
}

// ─── TESTIMONIAL SLIDER ─────────────────────────────────────────────────────
function initSlider() {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  if (!track) return;

  let index = 0;
  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  let visibleCount = window.innerWidth < 768 ? 1 : 2;

  function updateSlider() {
    const cardWidth = cards[0].offsetWidth + 24; // gap
    track.style.transform = `translateX(-${index * cardWidth}px)`;
  }

  prevBtn.addEventListener('click', () => {
    index = Math.max(0, index - 1);
    updateSlider();
  });

  nextBtn.addEventListener('click', () => {
    index = Math.min(total - visibleCount, index + 1);
    updateSlider();
  });

  // Auto slide
  setInterval(() => {
    if (index >= total - visibleCount) index = 0;
    else index++;
    updateSlider();
  }, 5000);

  window.addEventListener('resize', () => {
    visibleCount = window.innerWidth < 768 ? 1 : 2;
    index = 0;
    updateSlider();
  });
}

// ─── CONTACT FORM ───────────────────────────────────────────────────────────
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Sending…';
    setTimeout(() => {
      btn.textContent = '✓ Inquiry Sent!';
      btn.style.background = '#2a7a2a';
      setTimeout(() => {
        btn.textContent = 'Send Inquiry →';
        btn.style.background = '';
        form.reset();
      }, 3000);
    }, 1200);
  });
}

// ─── SMOOTH SCROLL ──────────────────────────────────────────────────────────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ─── GSAP ANIMATIONS ────────────────────────────────────────────────────────
function initGSAP() {
  if (!window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Marquee stays always running via CSS

  // Service cards 3D tilt on hover
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      gsap.to(card, {
        rotateX: -dy * 6,
        rotateY: dx * 6,
        duration: 0.3,
        ease: 'power2.out',
        transformPerspective: 800,
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'elastic.out(1, 0.7)' });
    });
  });

  // Project card parallax
  document.querySelectorAll('.project-card').forEach(card => {
    const img = card.querySelector('.project-img');
    if (!img) return;
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const dx = (e.clientX - rect.left) / rect.width - 0.5;
      const dy = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(img, {
        x: dx * 15,
        y: dy * 10,
        duration: 0.6,
        ease: 'power2.out',
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(img, { x: 0, y: 0, duration: 0.5, ease: 'power2.out' });
    });
  });

  // Section title letter reveal
  gsap.utils.toArray('.section-title').forEach(title => {
    ScrollTrigger.create({
      trigger: title,
      start: 'top 85%',
      onEnter: () => {
        gsap.from(title, {
          y: 30, opacity: 0, duration: 0.8, ease: 'power3.out',
        });
      },
    });
  });

  // Parallax hero stats
  gsap.to('.hero-stats', {
    y: 60,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Vision cards fly in
  gsap.utils.toArray('.vision-card').forEach((card, i) => {
    gsap.from(card, {
      x: i === 0 ? -60 : 60,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 80%',
      },
    });
  });

  // Footer big text
  gsap.from('.footer-big-text', {
    y: 50,
    opacity: 0,
    duration: 1.5,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#footer',
      start: 'top 80%',
    },
  });
}

// ─── VISION CANVAS ──────────────────────────────────────────────────────────
function initVisionCanvas() {
  const container = document.getElementById('visionCanvas');
  if (!container || !window.THREE) return;
  const w = container.offsetWidth;
  const h = container.offsetHeight;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(w, h);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, w / h, 0.1, 100);
  camera.position.set(0, 0, 20);

  // Wireframe icosahedron
  const geo = new THREE.IcosahedronGeometry(8, 1);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xc9a84c, wireframe: true, transparent: true, opacity: 0.15,
  });
  const sphere = new THREE.Mesh(geo, mat);
  scene.add(sphere);

  let t = 0;
  function renderVision() {
    requestAnimationFrame(renderVision);
    t++;
    sphere.rotation.x += 0.003;
    sphere.rotation.y += 0.005;
    renderer.render(scene, camera);
  }
  renderVision();
}

// ─── FORM INPUT ANIMATION ───────────────────────────────────────────────────
function initFormInputs() {
  document.querySelectorAll('.form-group input, .form-group textarea, .form-group select').forEach(input => {
    input.addEventListener('focus', () => {
      input.parentElement.style.borderColor = 'var(--gold)';
    });
    input.addEventListener('blur', () => {
      input.parentElement.style.borderColor = '';
    });
  });
}

// ─── STAT NUMBERS IN HERO ───────────────────────────────────────────────────
function initHeroStats() {
  const statNums = document.querySelectorAll('.stat-number[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        let cur = 0;
        const step = target / 50;
        const t = setInterval(() => {
          cur += step;
          if (cur >= target) { entry.target.textContent = target + '+'; clearInterval(t); }
          else entry.target.textContent = Math.floor(cur);
        }, 40);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  statNums.forEach(n => observer.observe(n));
}

// ─── INIT ALL ───────────────────────────────────────────────────────────────
function initAnimations() {
  initHeroCanvas();
  initParticles();
  initCityMap();
  initVisionCanvas();
  initReveal();
  initCounters();
  initProjectTabs();
  initSlider();
  initForm();
  initSmoothScroll();
  initGSAP();
  initFormInputs();
  initHeroStats();
}

// Mobile: ensure cursor hidden
if (window.innerWidth < 768) {
  if (cursor) cursor.style.display = 'none';
  if (follower) follower.style.display = 'none';
}
