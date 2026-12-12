const quotes = {
    Motivation: [
        { text: "Believe in yourself and never give up.", author: "Unknown" },
        { text: "Dream big and work hard.", author: "Unknown" },
        { text: "Every day is a new opportunity.", author: "Unknown" },
        { text: "Stay positive and keep moving forward.", author: "Unknown" }
    ],

    Success: [
        { text: "Success comes from hard work and dedication.", author: "Unknown" },
        { text: "Never stop learning and growing.", author: "Unknown" },
        { text: "Small steps lead to big achievements.", author: "Unknown" },
        { text: "Believe in your journey.", author: "Unknown" }
    ],

    Life: [
        { text: "Life is beautiful when you enjoy every moment.", author: "Unknown" },
        { text: "Make every day count.", author: "Unknown" },
        { text: "Happiness is a choice.", author: "Unknown" },
        { text: "Enjoy the little things in life.", author: "Unknown" }
    ],

    Love: [
        { text: "Love makes life more beautiful.", author: "Unknown" },
        { text: "Kindness is the language of love.", author: "Unknown" },
        { text: "True love begins with respect.", author: "Unknown" },
        { text: "Spread love wherever you go.", author: "Unknown" }
    ],

    Friendship: [
        { text: "A true friend is a precious gift.", author: "Unknown" },
        { text: "Friendship makes every journey special.", author: "Unknown" },
        { text: "Good friends make good memories.", author: "Unknown" },
        { text: "A friend understands your silence.", author: "Unknown" }
    ]
};

// Get HTML elements
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");
const category = document.getElementById("category");
const timer = document.getElementById("timer");
const playBtn = document.getElementById("playBtn");
const voiceBtn = document.getElementById("voiceBtn");
const copyBtn = document.getElementById("copyBtn");
const themeBtn = document.getElementById("themeBtn");
const status = document.getElementById("status");
const quoteCount = document.getElementById("quoteCount");

let currentIndex = 0;
let autoPlay = null;

// Display quote
function showQuote() {
    const selectedCategory = category.value;
    const categoryQuotes = quotes[selectedCategory];
    const currentQuote = categoryQuotes[currentIndex];

    quoteText.textContent = currentQuote.text;
    authorText.textContent = "— " + currentQuote.author;

    quoteCount.textContent =
        `Quote ${currentIndex + 1} of ${categoryQuotes.length}`;
}

// Next quote
function nextQuote() {
    const total = quotes[category.value].length;
    currentIndex = (currentIndex + 1) % total;
    showQuote();
}

// Previous quote
function previousQuote() {
    const total = quotes[category.value].length;
    currentIndex = (currentIndex - 1 + total) % total;
    showQuote();
}

// Category change
category.addEventListener("change", () => {
    currentIndex = 0;
    showQuote();
});

// Next and Previous buttons
document.getElementById("nextBtn")
    .addEventListener("click", nextQuote);

document.getElementById("prevBtn")
    .addEventListener("click", previousQuote);

// Stop autoplay
function stopAutoPlay() {
    clearInterval(autoPlay);
    autoPlay = null;

    playBtn.textContent = "▶ Auto Play";
    status.textContent = "Auto Play stopped.";
}

// Start autoplay
function startAutoPlay() {
    clearInterval(autoPlay);

    autoPlay = setInterval(() => {
        nextQuote();
    }, Number(timer.value) * 1000);

    playBtn.textContent = "⏸ Pause";
    status.textContent = "Auto Play is running...";
}

// Autoplay button
playBtn.addEventListener("click", () => {
    if (autoPlay) {
        stopAutoPlay();
    } else {
        startAutoPlay();
    }
});

// Timer change
timer.addEventListener("change", () => {
    if (autoPlay) {
        startAutoPlay();
    }
});

// Light and Dark theme
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";
});

// Voice over
voiceBtn.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
        status.textContent = "Voice is not supported.";
        return;
    }

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(
        quoteText.textContent
    );

    speech.lang = "en-US";
    speech.rate = 0.9;

    speechSynthesis.speak(speech);

    status.textContent = "Reading your quote...";
});

// Copy quote
copyBtn.addEventListener("click", async () => {
    const fullQuote =
        quoteText.textContent + " " + authorText.textContent;

    try {
        await navigator.clipboard.writeText(fullQuote);
        status.textContent = "Quote copied successfully!";
    } catch (error) {
        status.textContent = "Copy failed. Try manually copying.";
    }
});

// Display first quote when website opens
showQuote();