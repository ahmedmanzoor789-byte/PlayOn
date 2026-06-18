/* CG — Consultant Group | Main JavaScript */
'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initNavbar();
  initMobileMenu();
  initCustomCursor();
  initHero3D();
  initScrollAnimations();
  initCounters();
  initServiceCardTouch();
  initPortfolioFilter();
  initCardTilt();
  initContactForm();
  initSmoothScroll();
});

/* ================================================
   SCROLL PROGRESS
   ================================================ */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / max * 100) + '%';
  }, { passive: true });
}

/* ================================================
   NAVBAR
   ================================================ */
function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

/* ================================================
   MOBILE MENU
   ================================================ */
function initMobileMenu() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

/* ================================================
   CUSTOM CURSOR
   ================================================ */
function initCustomCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring || window.matchMedia('(pointer: coarse)').matches) return;

  let rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    dot.style.left  = e.clientX + 'px';
    dot.style.top   = e.clientY + 'px';
    rx += (e.clientX - rx) * 0.12;
    ry += (e.clientY - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';

    function lerp() {
      rx += (e.clientX - rx) * 0.12;
      ry += (e.clientY - ry) * 0.12;
      ring.style.left = rx + 'px';
      ring.style.top  = ry + 'px';
    }
    requestAnimationFrame(lerp);
  }, { passive: true });

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => ring.style.transform = 'translate(-50%,-50%) scale(1.6)');
    el.addEventListener('mouseleave', () => ring.style.transform = 'translate(-50%,-50%) scale(1)');
  });
}

/* ================================================
   THREE.JS HERO SCENE
   ================================================ */
function initHero3D() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const W = window.innerWidth, H = window.innerHeight;
  const isMobile = W < 768;

  /* --- Scene / Camera / Renderer --- */
  const scene    = new THREE.Scene();
  const camera   = new THREE.PerspectiveCamera(60, W / H, 0.1, 200);
  camera.position.z = 40;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isMobile, powerPreference: 'high-performance' });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);

  /* --- Particles --- */
  const COUNT = isMobile ? 60 : 130;
  const pos   = new Float32Array(COUNT * 3);
  const vel   = new Float32Array(COUNT * 3);

  for (let i = 0; i < COUNT; i++) {
    pos[i*3]   = (Math.random() - .5) * 80;
    pos[i*3+1] = (Math.random() - .5) * 50;
    pos[i*3+2] = (Math.random() - .5) * 30;
    vel[i*3]   = (Math.random() - .5) * .018;
    vel[i*3+1] = (Math.random() - .5) * .013;
  }

  const ptGeo = new THREE.BufferGeometry();
  ptGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const ptMat = new THREE.PointsMaterial({ color: 0xC4A882, size: .28, transparent: true, opacity: .72, sizeAttenuation: true });
  scene.add(new THREE.Points(ptGeo, ptMat));

  /* --- Connecting lines (pre-allocated buffer) --- */
  const MAX_LINES  = COUNT * 4;
  const lineBuf    = new Float32Array(MAX_LINES * 6);
  const lineGeo    = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.BufferAttribute(lineBuf, 3));
  lineGeo.setDrawRange(0, 0);
  const lineMesh = new THREE.LineSegments(lineGeo, new THREE.LineBasicMaterial({ color: 0xB8975A, transparent: true, opacity: .1 }));
  scene.add(lineMesh);

  /* --- Wireframe geometric shapes --- */
  function wfLine(geo, color = 0xD4AF6E, opacity = .28) {
    return new THREE.LineSegments(
      new THREE.WireframeGeometry(geo),
      new THREE.LineBasicMaterial({ color, transparent: true, opacity })
    );
  }

  /* Floating wireframe buildings */
  const bldgs = new THREE.Group();
  const addBox = (w, h, d, x, y, z, op) => {
    const m = wfLine(new THREE.BoxGeometry(w, h, d), 0xD4AF6E, op);
    m.position.set(x, y, z);
    bldgs.add(m);
  };
  addBox(3,  10, 2,  -16, 0,  -5,  .18);
  addBox(2,  15, 2,  -12, 3,  -9,  .12);
  addBox(4,  7,  3,  -19, -1, -6,  .1);
  addBox(2.5,12, 2,   14, 1,  -5,  .17);
  addBox(3.5,7,  2.5, 18, -1, -8,  .11);
  scene.add(bldgs);

  /* Central rotating crystal */
  const crystal = wfLine(new THREE.OctahedronGeometry(3.2, 0), 0xD4AF6E, .32);
  crystal.position.set(7, 1.5, -2);
  scene.add(crystal);

  const crystal2 = wfLine(new THREE.IcosahedronGeometry(2.2, 0), 0xC4A882, .18);
  crystal2.position.set(-9, -3, 0);
  scene.add(crystal2);

  /* Subtle grid plane at the bottom — blueprint feel */
  const gridGeo = new THREE.BufferGeometry();
  const gridLines = [];
  const GS = 5, GC = 10;
  for (let i = -GC; i <= GC; i++) {
    gridLines.push(-GC*GS, -14, i*GS, GC*GS, -14, i*GS);
    gridLines.push(i*GS,   -14, -GC*GS, i*GS, -14, GC*GS);
  }
  gridGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(gridLines), 3));
  scene.add(new THREE.LineSegments(gridGeo, new THREE.LineBasicMaterial({ color: 0xB8975A, transparent: true, opacity: .06 })));

  /* --- Mouse parallax --- */
  let mx = 0, my = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => {
    mx = (e.clientX / window.innerWidth  - .5) * 7;
    my = -(e.clientY / window.innerHeight - .5) * 4;
  }, { passive: true });

  /* --- Animation loop --- */
  let frame = 0;
  const THRESHOLD = 13;

  (function animate() {
    requestAnimationFrame(animate);
    frame++;

    /* Camera parallax */
    cx += (mx - cx) * .035;
    cy += (my - cy) * .035;
    camera.position.x = cx;
    camera.position.y = cy;
    camera.lookAt(0, 0, 0);

    /* Shape rotation */
    crystal.rotation.x  += .005;
    crystal.rotation.y  += .007;
    crystal2.rotation.x -= .004;
    crystal2.rotation.y += .006;
    bldgs.rotation.y    += .001;

    /* Particle movement */
    for (let i = 0; i < COUNT; i++) {
      pos[i*3]   += vel[i*3];
      pos[i*3+1] += vel[i*3+1];
      if (pos[i*3]   >  40) pos[i*3]   = -40;
      if (pos[i*3]   < -40) pos[i*3]   =  40;
      if (pos[i*3+1] >  25) pos[i*3+1] = -25;
      if (pos[i*3+1] < -25) pos[i*3+1] =  25;
    }
    ptGeo.attributes.position.needsUpdate = true;

    /* Update line connections every 4 frames */
    if (frame % 4 === 0) {
      let li = 0;
      for (let i = 0; i < COUNT && li < MAX_LINES - 1; i++) {
        for (let j = i + 1; j < COUNT && li < MAX_LINES - 1; j++) {
          const dx = pos[i*3] - pos[j*3];
          const dy = pos[i*3+1] - pos[j*3+1];
          if (Math.sqrt(dx*dx + dy*dy) < THRESHOLD) {
            const b = li * 6;
            lineBuf[b]   = pos[i*3];   lineBuf[b+1] = pos[i*3+1]; lineBuf[b+2] = pos[i*3+2];
            lineBuf[b+3] = pos[j*3];   lineBuf[b+4] = pos[j*3+1]; lineBuf[b+5] = pos[j*3+2];
            li++;
          }
        }
      }
      lineGeo.setDrawRange(0, li * 2);
      lineGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  })();

  /* Resize */
  window.addEventListener('resize', () => {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
}

/* ================================================
   SCROLL ANIMATIONS  (Intersection Observer)
   ================================================ */
function initScrollAnimations() {
  const targets = document.querySelectorAll('.anim-up, .anim-left, .anim-right');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: .12 });
  targets.forEach(t => io.observe(t));
}

/* ================================================
   ANIMATED COUNTERS
   ================================================ */
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el     = e.target;
      const target = parseInt(el.dataset.target, 10);
      const dur    = 1600;
      const step   = 16;
      const inc    = target / (dur / step);
      let cur      = 0;
      const tick   = () => {
        cur = Math.min(cur + inc, target);
        el.textContent = Math.floor(cur);
        if (cur < target) requestAnimationFrame(tick);
      };
      tick();
      io.unobserve(el);
    });
  }, { threshold: .4 });
  counters.forEach(c => io.observe(c));
}

/* ================================================
   SERVICE CARDS — touch flip toggle
   ================================================ */
function initServiceCardTouch() {
  if (!window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.svc-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('touch-flip');
      const inner = card.querySelector('.svc-inner');
      inner.style.transform = card.classList.contains('touch-flip') ? 'rotateY(180deg)' : '';
    });
  });
}

/* ================================================
   PORTFOLIO FILTER
   ================================================ */
function initPortfolioFilter() {
  const btns  = document.querySelectorAll('.pf-btn');
  const cards = document.querySelectorAll('.pf-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

/* ================================================
   PORTFOLIO CARD 3D TILT
   ================================================ */
function initCardTilt() {
  document.querySelectorAll('.pf-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const x  = e.clientX - r.left;
      const y  = e.clientY - r.top;
      const rx = (y / r.height - .5) * -10;
      const ry = (x / r.width  - .5) *  10;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) scale(1)';
      card.style.transition = 'transform .5s ease';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none';
    });
  });
}

/* ================================================
   ABOUT CARD — subtle mouse tilt
   ================================================ */
function initAboutCardTilt() {
  const card = document.getElementById('aboutCard');
  if (!card) return;
  card.closest('.about-visual').addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const x  = e.clientX - r.left - r.width / 2;
    const y  = e.clientY - r.top  - r.height / 2;
    card.style.transform = `perspective(900px) rotateY(${x/25}deg) rotateX(${-y/25}deg) translateY(-4px)`;
  });
  card.closest('.about-visual').addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .6s ease';
  });
}
document.addEventListener('DOMContentLoaded', initAboutCardTilt);

/* ================================================
   CONTACT FORM — pre-fill WhatsApp & show success
   ================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const ok   = document.getElementById('formOk');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    /* Collect values */
    const name    = (document.getElementById('cfName')?.value    || '').trim();
    const phone   = (document.getElementById('cfPhone')?.value   || '').trim();
    const email   = (document.getElementById('cfEmail')?.value   || '').trim();
    const service = (document.getElementById('cfService')?.value || '');
    const msg     = (document.getElementById('cfMsg')?.value     || '').trim();

    /* Basic validation */
    if (!name || !phone || !service || !msg) {
      alert('Please fill in all required fields.');
      return;
    }

    /* Build WhatsApp message */
    const waText = [
      `Hi Consultant Group (CG)!`,
      ``,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : '',
      email ? `Email: ${email}` : '',
      `Service: ${service}`,
      ``,
      `Details: ${msg}`,
    ].filter(Boolean).join('\n');

    /* REPLACE 923000000000 with your real WhatsApp number */
    const waUrl = `https://wa.me/923000000000?text=${encodeURIComponent(waText)}`;

    if (ok) ok.classList.add('show');
    form.reset();

    setTimeout(() => window.open(waUrl, '_blank'), 800);
  });
}

/* ================================================
   SMOOTH SCROLL
   ================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id  = a.getAttribute('href').slice(1);
      const el  = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h'), 10) || 72;
      window.scrollTo({ top: el.offsetTop - navH, behavior: 'smooth' });
    });
  });
}
