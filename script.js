
// LOGIN DETAILS
const correctUsername = "Tombi";
const correctPassword = "princess";

// PAGE NAVIGATION
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    // Stop videos when leaving the video page
    document.querySelectorAll("video").forEach(video => {
        video.pause();
    });

    window.scrollTo(0, 0);
}

// LOGIN FUNCTION
function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    if (
        username === correctUsername &&
        password === correctPassword
    ) {
        showPage("wishPage");
    } else {
        document.getElementById("loginError").innerText =
            "Oops! Wrong username or password. Try again, princess! 💗";
    }
}

// MOVE THE NO BUTTON
const noButton = document.getElementById("noButton");
const answerArea = document.querySelector(".answer-buttons");

function moveNoButton() {
    const maxX = answerArea.clientWidth - noButton.offsetWidth;
    const maxY = answerArea.clientHeight - noButton.offsetHeight;

    const randomX = Math.random() * Math.max(0, maxX);
    const randomY = Math.random() * Math.max(0, maxY);

    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";
}

noButton.addEventListener("mouseenter", moveNoButton);
noButton.addEventListener("touchstart", function(event) {
    event.preventDefault();
    moveNoButton();
}, { passive: false });

noButton.addEventListener("click", moveNoButton);

// YES BUTTON CELEBRATION
function celebrate() {
    document.getElementById("celebration").style.display = "block";

    document.getElementById("yesButton").style.display = "none";
    noButton.style.display = "none";

    createEmojiCelebration();

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}

// FLOATING EMOJI CELEBRATION
function createEmojiCelebration() {
    const emojis = ["💗", "💕", "💖", "🥰", "😘", "🌸", "💋", "🎉"];

    for (let i = 0; i < 35; i++) {
        const emoji = document.createElement("span");

        emoji.className = "party-float";
        emoji.innerText =
            emojis[Math.floor(Math.random() * emojis.length)];

        emoji.style.left = Math.random() * 100 + "vw";
        emoji.style.animationDelay = Math.random() * 3 + "s";

        document.body.appendChild(emoji);

        setTimeout(() => {
            emoji.remove();
        }, 5000);
    }
}
