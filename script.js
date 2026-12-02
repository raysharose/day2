
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});


// TYPING ANIMATION

const typingElement = document.getElementById("typing");

const words = [
    "Cyber Security Student",
    "Tech Enthusiast",
    "Aspiring Ethical Hacker",
    "Future Security Professional"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex - 1);

        charIndex--;

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex + 1);

        charIndex++;

    }

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {

        deleting = true;
        speed = 1200;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// SCROLL REVEAL ANIMATION

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.1
});

sections.forEach(function(section) {

    observer.observe(section);

});


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const subject = encodeURIComponent("Portfolio Contact Message");

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\nMessage: " + message
    );

    // CHANGE THIS TO YOUR EMAIL ADDRESS

    window.location.href =
        "mailto:your-email@example.com?subject=" +
        subject + "&body=" + body;

});
