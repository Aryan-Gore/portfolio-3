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