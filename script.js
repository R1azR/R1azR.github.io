// === Navigation Switching ===
const navButtons = document.querySelectorAll(".nav-btn");
const sections = document.querySelectorAll(".content-section");

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    navButtons.forEach((btn) => btn.classList.remove("active"));
    sections.forEach((sec) => sec.classList.remove("active"));
    button.classList.add("active");
    document.getElementById(button.dataset.section).classList.add("active");
  });
});

// === Typing Animation (Home) ===
const typingText = document.getElementById("typing-text");
const text = [
  "I'm an AI Engineer passionate about Machine Learning, NLP, and Data Science.",
  "I love working with Large Language Models (LLMs) and real-world AI solutions.",
  "Welcome to my portfolio — let's build something intelligent together!"
];
let index = 0;
let charIndex = 0;

function typeEffect() {
  if (charIndex < text[index].length) {
    typingText.textContent += text[index].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 50);
  } else {
    setTimeout(() => {
      typingText.textContent = "";
      index = (index + 1) % text.length;
      charIndex = 0;
      typeEffect();
    }, 2500);
  }
}
typeEffect();

// === Dynamic Writing (Personal Info) ===
const personalTyping = document.getElementById("personal-typing-text");
const personalLines = [
  "Beyond technology, I believe innovation begins with curiosity.",
  "My journey blends code, creativity, and continuous learning.",
  "Every project I build reflects my passion for intelligent systems.",
  "I aim to use AI for solving real-world challenges with impact."
];
let pIndex = 0;
let pCharIndex = 0;

function personalTypeEffect() {
  if (personalTyping) {
    if (pCharIndex < personalLines[pIndex].length) {
      personalTyping.textContent += personalLines[pIndex].charAt(pCharIndex);
      pCharIndex++;
      setTimeout(personalTypeEffect, 60);
    } else {
      setTimeout(() => {
        personalTyping.textContent = "";
        pIndex = (pIndex + 1) % personalLines.length;
        pCharIndex = 0;
        personalTypeEffect();
      }, 3000);
    }
  }
}
personalTypeEffect();

// === Contact Form Simulation ===
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "Sending...";
    setTimeout(() => {
      formStatus.textContent = "✅ Message sent successfully (Demo mode)";
      contactForm.reset();
    }, 1500);
  });
}
