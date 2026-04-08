/* ══════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════ */
const cursorDot = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0,
    mouseY = 0,
    ringX = 0,
    ringY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top = mouseY + 'px';
});

function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card').forEach((el) => {
    el.addEventListener('mouseenter', () => {
        cursorDot.style.transform = 'translate(-50%, -50%) scale(2)';
        cursorRing.style.opacity = '0';
    });
    el.addEventListener('mouseleave', () => {
        cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorRing.style.opacity = '0.6';
    });
});


/* ══════════════════════════════════════
   TYPING EFFECT
══════════════════════════════════════ */
const words = ["Frontend Developer", "JavaScript Developer", "Python Programmer", "Problem Solver", "UI Enthusiast"];
let wordIndex = 0,
    charIndex = 0,
    isDeleting = false;
const typingEl = document.getElementById('typing');

function typeLoop() {
    const currentWord = words[wordIndex];
    charIndex += isDeleting ? -1 : 1;
    typingEl.textContent = currentWord.slice(0, charIndex);

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1400);
        return;
    }
    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(typeLoop, isDeleting ? 45 : 110);
}
typeLoop();


/* ══════════════════════════════════════
   SCROLL REVEAL + SKILL BARS
══════════════════════════════════════ */
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.classList.contains('skill-card')) {
                const bar = entry.target.querySelector('.skill-fill');
                if (bar) bar.style.width = bar.dataset.width + '%';
            }
            entry.target.querySelectorAll('.skill-fill').forEach((bar) => {
                bar.style.width = bar.dataset.width + '%';
            });
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));


/* ══════════════════════════════════════
   ACTIVE NAV HIGHLIGHT
══════════════════════════════════════ */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let currentSection = '';
    sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 200) {
            currentSection = section.id;
        }
    });
    navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + currentSection);
    });
});


/* ══════════════════════════════════════
   MOBILE HAMBURGER MENU
══════════════════════════════════════ */
const hamburger = document.getElementById('hamburger');
const navLinksEl = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
});

// Close menu when a nav link is clicked
navLinksEl.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinksEl.classList.remove('open'));
});


/* ══════════════════════════════════════
   PARALLAX BLOBS ON MOUSE MOVE
══════════════════════════════════════ */
document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    document.querySelector('.blob1').style.transform = `translate(${x * 0.8}px,  ${y * 0.8}px)`;
    document.querySelector('.blob2').style.transform = `translate(${-x * 0.6}px, ${-y * 0.6}px)`;
    document.querySelector('.blob3').style.transform = `translate(${x * 0.4}px,  ${y * 0.4}px)`;
});