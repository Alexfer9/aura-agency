const isMobile = window.innerWidth < 768 || 'ontouchstart' in window;
let cursor, follower;

if (!isMobile) {
  cursor = document.getElementById('cursor');
  follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
  }, { passive: true });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .project-card, .service-card, .stat-card, .team-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
      follower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
      follower.classList.remove('hover');
    });
  });
}

const navbar = document.getElementById('navbar');
let tickingNav = false;
window.addEventListener('scroll', () => {
  if (!tickingNav) {
    requestAnimationFrame(() => {
      navbar.classList.toggle('scrolled', window.scrollY > 80);
      tickingNav = false;
    });
    tickingNav = true;
  }
}, { passive: true });

const parallaxBg = document.getElementById('parallaxBg');
const parallaxSection = document.getElementById('parallax-cta');

if (parallaxBg && !isMobile) {
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const rect = parallaxSection.getBoundingClientRect();
        const scrolled = (window.innerHeight - rect.top) * 0.08;
        parallaxBg.style.transform = `translateY(${scrolled}px)`;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
  observer.observe(el);
});

const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationId;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas, { passive: true });

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;
    this.opacity = Math.random() * 0.5 + 0.1;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(162, 155, 254, ${this.opacity})`;
    ctx.fill();
  }
}

const connectDist = isMobile ? 80 : 150;
const connectOpacity = isMobile ? 0.08 : 0.15;
const particleCount = isMobile
  ? Math.min(25, Math.floor(canvas.width * canvas.height / 40000))
  : Math.min(80, Math.floor(canvas.width * canvas.height / 15000));

for (let i = 0; i < particleCount; i++) {
  particles.push(new Particle());
}

function connectParticles() {
  if (isMobile) return;
  const len = particles.length;
  for (let i = 0; i < len; i++) {
    const pi = particles[i];
    for (let j = i + 1; j < len; j++) {
      const pj = particles[j];
      const dx = pi.x - pj.x;
      const dy = pi.y - pj.y;
      const dist = dx * dx + dy * dy;

      if (dist < connectDist * connectDist) {
        const d = Math.sqrt(dist);
        const opacity = (1 - d / connectDist) * connectOpacity;
        ctx.beginPath();
        ctx.moveTo(pi.x, pi.y);
        ctx.lineTo(pj.x, pj.y);
        ctx.strokeStyle = `rgba(162, 155, 254, ${opacity})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const len = particles.length;
  for (let i = 0; i < len; i++) {
    particles[i].update();
    particles[i].draw();
  }
  connectParticles();
  animationId = requestAnimationFrame(animateParticles);
}
animateParticles();

setTimeout(() => {
  document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));
}, 200);

const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Gracias por contactarnos! Te responderemos pronto.');
  });
}
