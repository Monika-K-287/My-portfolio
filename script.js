// Mobile navigation

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {

    navbar.classList.toggle("active");

});

// Close menu after clicking a link

document.querySelectorAll("#navbar a").forEach(link => {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

    });

});

// Typing animation

const words = [
    "AI Student",
    "Python Programmer",
    "Technology Enthusiast",
    "Aspiring Developer"
];

let wordIndex = 0;

const typingElement = document.querySelector(".typing");

function changeText() {

    typingElement.textContent = words[wordIndex];

    wordIndex = (wordIndex + 1) % words.length;

}

changeText();

setInterval(changeText, 2000);