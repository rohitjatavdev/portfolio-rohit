// ======================================
// ROHIT PORTFOLIO - COMPLETE JAVASCRIPT
// ======================================

// 1. LOADING SCREEN

window.addEventListener("load", () => {
const loader = document.getElementById("loader");

if (loader) {
    setTimeout(() => {
        loader.classList.add("hide");
    }, 800);
}

});

// 2. MOBILE NAVBAR

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

if (menuToggle && navbar) {

menuToggle.addEventListener("click", () => {

    navbar.classList.toggle("show");

    const isOpen = navbar.classList.contains("show");

    menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';

    menuToggle.setAttribute("aria-expanded", isOpen);

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("show");

        menuToggle.innerHTML =
            '<i class="fas fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

}

// 3. ACTIVE NAVIGATION

const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll("section[id]");

if ("IntersectionObserver" in window) {

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navLinks.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );

            });

        }

    });

}, { threshold: 0.35 });

sections.forEach(section => {
    sectionObserver.observe(section);
});

}

// 4. DARK / LIGHT THEME

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight =
        document.body.classList.contains("light-theme");

    themeToggle.innerHTML = isLight
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';

});

}

// 5. TYPING ANIMATION

const typingText = document.getElementById("typingText");

const words = [
"Web Developer",
"Creative Thinker",
"Tech Enthusiast",
"Future Innovator"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeAnimation() {

if (!typingText) return;

const currentWord = words[wordIndex];

if (deleting) {
    charIndex--;
} else {
    charIndex++;
}

typingText.textContent =
    currentWord.substring(0, charIndex);

let speed = deleting ? 55 : 110;

if (!deleting && charIndex === currentWord.length) {

    deleting = true;
    speed = 1300;

} else if (deleting && charIndex === 0) {

    deleting = false;

    wordIndex = (wordIndex + 1) % words.length;

    speed = 400;

}

setTimeout(typeAnimation, speed);

}

if (typingText) {
typeAnimation();
}

// 6. LIVE CLOCK

function updateClock() {

const clock = document.getElementById("clock");

if (!clock) return;

const now = new Date();

clock.textContent = now.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
});

}

updateClock();
setInterval(updateClock, 1000);

// 7. BACK TO TOP

const backToTop = document.getElementById("backToTop");

if (backToTop) {

window.addEventListener("scroll", () => {

    backToTop.classList.toggle(
        "show",
        window.scrollY > 400
    );

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

}

// 8. AI CHAT ASSISTANT

const chatBox = document.getElementById("chatBox");
const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");

let lastReply = "Hello! Welcome to Rohit's portfolio.";

function toggleChat() {

if (!chatBox) return;

const isOpen = chatBox.style.display === "block";

chatBox.style.display = isOpen ? "none" : "block";

if (!isOpen && userInput) {
    userInput.focus();
}

}

// 9. ADD CHAT MESSAGE

function addMessage(message, sender) {

if (!chatMessages) return;

const messageElement = document.createElement("p");

messageElement.textContent =
    (sender === "user" ? "👤 You: " : "🤖 ROHIT AI: ") +
    message;

messageElement.style.padding = "10px";
messageElement.style.margin = "8px 0";
messageElement.style.borderRadius = "10px";

messageElement.style.background =
    sender === "user" ? "#202044" : "#15333b";

chatMessages.appendChild(messageElement);

chatMessages.scrollTop = chatMessages.scrollHeight;

}

// 10. SMART AI RESPONSES

function getAIResponse(message) {

const msg = message.toLowerCase().trim();

if (!msg) {
    return "Please ask me something.";
}

// Greetings
if (/^(hi|hello|hey|namaste|नमस्ते|हेलो)/i.test(msg)) {
    return "Hello! Welcome to Rohit's futuristic portfolio. How can I help you?";
}

// Identity
if (
    msg.includes("who are you") ||
    msg.includes("your name") ||
    msg.includes("तुम कौन हो") ||
    msg.includes("तुम्हारा नाम")
) {
    return "I am ROHIT AI Assistant, a demo virtual assistant on Rohit's portfolio.";
}

// About
if (
    msg.includes("about") ||
    msg.includes("rohit") ||
    msg.includes("रोहित")
) {
    return "Rohit is an aspiring web developer interested in coding, creative websites and technology.";
}

// Skills
if (
    msg.includes("skill") ||
    msg.includes("technology") ||
    msg.includes("कौशल")
) {
    return "This portfolio showcases HTML, CSS, JavaScript and AI experiments.";
}

// Projects
if (
    msg.includes("project") ||
    msg.includes("work") ||
    msg.includes("प्रोजेक्ट")
) {
    return "Explore the Projects section to see the portfolio, AI assistant demo and web experiments.";
}

// Contact
if (
    msg.includes("contact") ||
    msg.includes("email") ||
    msg.includes("संपर्क")
) {
    return "Visit the Contact section to connect with Rohit by email.";
}

// Services
if (msg.includes("service") || msg.includes("सेवा")) {
    return "The Services section introduces web development, UI design and responsive design.";
}

// Time
if (msg.includes("time") || msg.includes("समय")) {
    return "Current time: " + new Date().toLocaleTimeString();
}

// Date
if (msg.includes("date") || msg.includes("तारीख")) {
    return "Today's date: " + new Date().toLocaleDateString();
}

// Thanks
if (
    msg.includes("thank") ||
    msg.includes("धन्यवाद")
) {
    return "You're welcome! Thanks for visiting Rohit's portfolio.";
}

// Help
if (
    msg.includes("help") ||
    msg.includes("मदद")
) {
    return "You can ask about Rohit, skills, projects, services and contact details.";
}

// Unknown question
return "Sorry, mujhe is sawal ka jawab nahi mila. Please kuch aur pucho!";

}

// 11. SEND MESSAGE

function sendMessage() {

if (!userInput) return;

const message = userInput.value.trim();

if (!message) return;

addMessage(message, "user");

userInput.value = "";

setTimeout(() => {

    const reply = getAIResponse(message);

    lastReply = reply;

    addMessage(reply, "ai");

    speak(reply);

}, 500);

}

// ENTER KEY

if (userInput) {

userInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        sendMessage();
    }

});

}

// 12. VOICE REPLY

function speak(text) {

if (!("speechSynthesis" in window)) {

    addMessage("Voice output is not supported in this browser.", "ai");

    return;

}

window.speechSynthesis.cancel();

const speech = new SpeechSynthesisUtterance(text);

speech.lang = /[\u0900-\u097F]/.test(text)
    ? "hi-IN"
    : "en-IN";

speech.rate = 0.95;
speech.pitch = 1;

window.speechSynthesis.speak(speech);

}

// SPEAK LAST REPLY

function speakLast() {
speak(lastReply);
}

// 13. VOICE INPUT

function startVoice() {

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (!SpeechRecognition) {

    addMessage(
        "Voice recognition is not supported. Try a compatible browser.",
        "ai"
    );

    return;

}

const recognition = new SpeechRecognition();

recognition.lang = "hi-IN";
recognition.continuous = false;
recognition.interimResults = false;

recognition.onstart = () => {

    addMessage("Listening... Please speak now.", "ai");

};

recognition.onresult = event => {

    const voiceText =
        event.results[0][0].transcript;

    userInput.value = voiceText;

    sendMessage();

};

recognition.onerror = () => {

    addMessage(
        "Sorry, voice recognition failed. Please try again.",
        "ai"
    );

};

recognition.start();

}

// 14. SCROLL REVEAL ANIMATION

if ("IntersectionObserver" in window) {

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, { threshold: 0.1 });

document.querySelectorAll(
    ".skill-card, .project-card, .about-stats div"
).forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(25px)";
    element.style.transition = "all 0.7s ease";

    revealObserver.observe(element);

});

// Add visible animation style
const revealStyle = document.createElement("style");

revealStyle.textContent = `
    .skill-card.visible,
    .project-card.visible,
    .about-stats div.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;

document.head.appendChild(revealStyle);

}

// 15. CONSOLE MESSAGE

console.log(
"%c ROHIT PORTFOLIO LOADED SUCCESSFULLY ",
"background:#00f5ff;color:#000;font-size:16px;font-weight:bold;padding:10px;"
);
