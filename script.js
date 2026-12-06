// ================================
// LOADER
// ================================

window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if (loader) {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }
});

// ================================
// TYPING EFFECT
// ================================

const typing = document.getElementById("typing");

const words = [
    "UI/UX Designer",
    "Frontend Developer",
    "Creative Thinker",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typing) return;

    const current = words[wordIndex];

    if (!deleting) {

        typing.textContent = current.substring(0, charIndex++);
    } else {

        typing.textContent = current.substring(0, charIndex--);
    }

    let speed = deleting ? 60 : 110;

    if (!deleting && charIndex === current.length + 1) {
        deleting = true;
        speed = 1500;
    }

    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();

// ================================
// SCROLL REVEAL
// ================================

const revealElements = document.querySelectorAll(
    ".section,.project-card,.skill,.about-card,.timeline-item,.contact-box"
);

function reveal() {

    revealElements.forEach(el => {

        const top = el.getBoundingClientRect().top;

        if (top < window.innerHeight - 120) {

            el.classList.add("active");

        }

    });

}

window.addEventListener("scroll", reveal);
reveal();

// ================================
// PROGRESS BAR
// ================================

const progress = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {

    if (!progress) return;

    const total =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const percent = (window.scrollY / total) * 100;

    progress.style.width = percent + "%";

});

// ================================
// BACK TO TOP
// ================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 500) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

// ================================
// MOBILE MENU
// ================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (navLinks.classList.contains("active")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuBtn.querySelector("i").classList.remove("fa-xmark");
            menuBtn.querySelector("i").classList.add("fa-bars");

        });

    });

}
// ================================
// ACTIVE NAV LINK
// ================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ================================
// CUSTOM CURSOR
// ================================

const cursor = document.getElementById("cursor");

document.addEventListener("mousemove", e => {

    if (!cursor) return;

    cursor.style.left = e.clientX - 9 + "px";

    cursor.style.top = e.clientY - 9 + "px";

});

document.querySelectorAll("a,button").forEach(el => {

    el.addEventListener("mouseenter", () => {

        if (cursor) {

            cursor.style.transform = "scale(2)";

        }

    });

    el.addEventListener("mouseleave", () => {

        if (cursor) {

            cursor.style.transform = "scale(1)";

        }

    });

});

// ================================
// SMOOTH NAVBAR SHADOW
// ================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (!navbar) return;

    if (window.scrollY > 80) {

        navbar.style.padding = "12px 30px";

        navbar.style.background = "rgba(255,255,255,.82)";

        navbar.style.backdropFilter = "blur(18px)";

    } else {

        navbar.style.padding = "16px 32px";

        navbar.style.background = "rgba(255,255,255,.45)";

    }

});

// ================================
// RIPPLE EFFECT
// ================================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(this.clientWidth, this.clientHeight);

        const radius = diameter / 2;

        circle.style.width = circle.style.height = diameter + "px";

        circle.style.left = e.clientX - this.offsetLeft - radius + "px";

        circle.style.top = e.clientY - this.offsetTop - radius + "px";

        circle.classList.add("ripple");

        const ripple = this.querySelector(".ripple");

        if (ripple) {

            ripple.remove();

        }

        this.appendChild(circle);

    });

});

// ================================
// PARALLAX BLOBS
// ================================

const blobs = document.querySelectorAll(".bg-blur");

window.addEventListener("mousemove", e => {

    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    blobs.forEach((blob, i) => {

        blob.style.transform =
            `translate(${x * (i + 1)}px, ${y * (i + 1)}px)`;

    });

});

// ================================
// YEAR
// ================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

console.log("Portfolio Loaded Successfully 🚀");

emailjs.init("YOUR_PUBLIC_KEY");

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e){

e.preventDefault();

emailjs.sendForm(

"YOUR_SERVICE_ID",

"YOUR_TEMPLATE_ID",

this

)

.then(function(){

document.getElementById("status").innerHTML="✅ Message Sent Successfully!";

form.reset();

})

.catch(function(){

document.getElementById("status").innerHTML="❌ Something went wrong.";

});

});
//hidden projects 
  document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById('projectsToggleBtn');
    const projectsGrid = document.querySelector('.projects-grid');

    if (toggleBtn && projectsGrid) {
        toggleBtn.addEventListener('click', () => {
            const isCurrentlyExpanded = projectsGrid.classList.contains('expanded');

            if (isCurrentlyExpanded) {
                // COLLAPSING: play fade-out first, then remove expanded
                projectsGrid.classList.remove('expanded');
                projectsGrid.classList.add('closing');
                toggleBtn.classList.remove('is-open');
                toggleBtn.querySelector('.btn-text').textContent = 'View All Projects';

                setTimeout(() => {
                    projectsGrid.classList.remove('closing');
                }, 400); // matches hideCard animation duration

                document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });

            } else {
                // EXPANDING: unchanged
                projectsGrid.classList.add('expanded');
                toggleBtn.classList.add('is-open');
                toggleBtn.querySelector('.btn-text').textContent = 'View Less';
            }
        });
    }
});


(function () {
  const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';
  const dev = (slug) => `${DEVICON}${slug}/${slug}-original.svg`;

  // The first 9 are shown (3 x 3). The rest slowly swap in over time.
  // EDIT THIS LIST to match your own skills. name = label on the back, src = logo.
  const techs = [
    { name: 'HTML5',        src: dev('html5') },
    { name: 'CSS3',         src: dev('css3') },
    { name: 'JavaScript',   src: dev('javascript') },
    { name: 'React',        src: dev('react') },
    { name: 'Figma',        src: dev('figma') },
    { name: 'Bootstrap',    src: dev('bootstrap') },
    { name: 'Tailwind CSS', src: dev('tailwindcss') },
    { name: 'Git',          src: dev('git') },
    { name: 'Python',       src: dev('python') },
    // --- swap-in pool ---
    { name: 'Java',         src: dev('java') },
    { name: 'Node.js',      src: dev('nodejs') },
    { name: 'MySQL',        src: dev('mysql') },
    { name: 'MongoDB',      src: dev('mongodb') },
    { name: 'GitHub',       src: dev('github') },
    { name: 'TypeScript',   src: dev('typescript') },
    { name: 'Firebase',     src: dev('firebase') },
    { name: 'VS Code',      src: dev('vscode') },
    { name: 'C++',          src: dev('cplusplus') }
  ];

  const COUNT = 9;
  const SWAP_EVERY_MS = 3500;
  const TILT_DEG = 8;            // max tilt towards the cursor
  const GLOW_RADIUS = 260;       // how far (px) the cursor lights up nearby tiles
  const GLOW_STRENGTH = 0.35;    // max purple glow on a tile (0 - 1)

  const field = document.getElementById('techField');
  if (!field) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const shown = techs.slice(0, COUNT);
  const pool  = techs.slice(COUNT);

  function setTech(box, tech) {
    box._tech = tech;
    box.dataset.name = tech.name;
    const imgs = box.querySelectorAll('img');          // [0] front (grey), [1] back (colour)
    imgs[0].src = tech.src;  imgs[0].alt = '';
    imgs[1].src = tech.src;  imgs[1].alt = tech.name;
    box.querySelector('.tech-name').textContent = tech.name;
  }

  shown.forEach((tech, i) => {
    const box = document.createElement('div');
    box.className = 'tech-box';
    box.style.setProperty('--in', (i * 0.06).toFixed(2) + 's');
    box.innerHTML =
      '<div class="tech-inner">' +
        '<div class="tech-face tech-front"><img alt="" loading="lazy"></div>' +
        '<div class="tech-face tech-back"><img alt="" loading="lazy"><span class="tech-name"></span></div>' +
      '</div>';
    setTech(box, tech);

    // tap to flip on touch devices
    box.addEventListener('click', () => box.classList.toggle('flipped'));
    field.appendChild(box);
  });

  // Every few seconds, fade one idle box's logo out and a new one in,
  // so all techs get shown without making the grid bigger.
  if (pool.length && !reduceMotion) {
    setInterval(() => {
      const idle = [...field.children].filter(
        (b) => !b.matches(':hover') && !b.classList.contains('flipped')
      );
      if (!idle.length) return;
      const box = idle[Math.floor(Math.random() * idle.length)];
      const next = pool[0];
      const pre = new Image();                       // preload so it never pops in
      pre.onload = () => {
        pool.shift();
        pool.push(box._tech);
        const mono = box.querySelector('.tech-front img');
        mono.classList.add('swap');
        setTimeout(() => { setTech(box, next); mono.classList.remove('swap'); }, 320);
      };
      pre.onerror = () => pool.push(pool.shift());   // skip a logo that fails to load
      pre.src = next.src;
    }, SWAP_EVERY_MS);
  }

  // Cursor effects: grid spotlight + tile glow + tilt on the hovered tile.
  if (!reduceMotion) {
    const zone = field.closest('section') || document.body;
    let px = 0, py = 0, raf = 0;

    function paint() {
      raf = 0;
      const fr = field.getBoundingClientRect();
      field.style.setProperty('--mx', (px - fr.left) + 'px');
      field.style.setProperty('--my', (py - fr.top) + 'px');

      const under = document.elementFromPoint(px, py);
      const hovered = under && under.closest ? under.closest('.tech-box') : null;

      for (const box of field.children) {
        const r = box.getBoundingClientRect();
        const lx = px - r.left, ly = py - r.top;
        const d = Math.hypot(lx - r.width / 2, ly - r.height / 2);
        box.style.setProperty('--tx', lx + 'px');
        box.style.setProperty('--ty', ly + 'px');
        box.style.setProperty('--ta', Math.max(0, GLOW_STRENGTH * (1 - d / GLOW_RADIUS)).toFixed(3));

        if (box === hovered) {
          const nx = lx / r.width - 0.5, ny = ly / r.height - 0.5;
          box.style.transform =
            `perspective(700px) rotateX(${(-ny * TILT_DEG * 2).toFixed(2)}deg) ` +
            `rotateY(${(nx * TILT_DEG * 2).toFixed(2)}deg) scale(1.04)`;
        } else {
          box.style.transform = '';
        }
      }
    }

    zone.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(paint);
    });

    zone.addEventListener('pointerleave', () => {
      field.style.removeProperty('--mx');
      field.style.removeProperty('--my');
      for (const box of field.children) {
        box.style.removeProperty('--ta');
        box.style.transform = '';
      }
    });
  }
})();