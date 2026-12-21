
/* ==================================
   ELAMATHI PORTFOLIO
   JAVASCRIPT
================================== */


/* 1. TYPING ANIMATION */

const typingElement = document.getElementById("typing");

const words = [
    "Computer Engineering Student",
    "Web Developer",
    "AI Enthusiast",
    "Machine Learning Learner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {
        speed = 1500;
        deleting = true;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 500;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


/* 2. SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function(element) {
    observer.observe(element);
});


/* 3. DARK AND LIGHT THEME */

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

    themeToggle.addEventListener("click", function() {

        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeToggle.textContent = "🌙";
        } else {
            themeToggle.textContent = "☀";
        }

    });

}


/* 4. MOBILE NAVIGATION MENU */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function() {

        navMenu.classList.toggle("active");

        if (navMenu.classList.contains("active")) {
            menuToggle.textContent = "✕";
        } else {
            menuToggle.textContent = "☰";
        }

    });


    /* Close menu after selecting a link */

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navMenu.classList.remove("active");
            menuToggle.textContent = "☰";

        });

    });

}


/* 5. CONSOLE MESSAGE */

console.log("Welcome to Elamathi's Portfolio!");
console.log("Website loaded successfully!");
