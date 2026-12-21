
// Typing animation
const typingElement = document.getElementById("typing");

const roles = [
    "Computer Engineering Student",
    "Web Developer",
    "AI Enthusiast",
    "Machine Learning Learner"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {
    const currentRole = roles[roleIndex];

    if (typingElement) {
        typingElement.textContent = currentRole.substring(0, charIndex);
    }

    if (!deleting) {
        charIndex++;

        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeAnimation, 1200);
            return;
        }
    } else {
        charIndex--;

        if (charIndex < 0) {
            deleting = false;
            charIndex = 0;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeAnimation, deleting ? 45 : 85);
}

typeAnimation();

// Scroll reveal
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(element => observer.observe(element));

// Theme toggle
const themeButton = document.getElementById("theme-toggle");

if (localStorage.getItem("portfolio-theme") === "light") {
    document.body.classList.add("light-theme");
    themeButton.textContent = "☾";
}

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    themeButton.textContent = isLight ? "☾" : "☀";

    localStorage.setItem(
        "portfolio-theme",
        isLight ? "light" : "dark"
    );
});

// Mobile navigation
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

console.log("Welcome to Elamathi's Portfolio!");
