function createEffect(emoji, extraClass = "") {
    const container = document.getElementById("effect-container");

    for (let i = 0; i < 30; i++) {
        const span = document.createElement("span");
        span.innerText = emoji;
        span.className = "effect " + extraClass;
        span.style.left = Math.random() * 100 + "vw";
        span.style.animationDuration = (Math.random() * 2 + 3) + "s";

        container.appendChild(span);

        setTimeout(() => {
            span.remove();
        }, 5000);
    }
}

function openSurprise(type) {
    if (type === "balloons") {
         createEffect("🎈");
        alert("🎈 May your life always be full of happiness and smiles 💕");
       
    } 
    else if (type === "cake") {
        alert("🎂 Happy Birthday! May all your wishes come true ❤️");
        createEffect("🎂");
    } 
    else if (type === "roses") {
        alert("🌹 You are truly special 🌹");
        createEffect("🌹", "rose");
    } 
    else if (type === "gift") {
        alert("🎁 You make every moment brighter ✨");
        createEffect("🎁");
    }
}

let isPlaying = false;

function toggleMusic() {
    const music = document.getElementById("music");
    const btn = document.querySelector(".music-btn");

    if (!isPlaying) {
        music.play();
        isPlaying = true;
        btn.innerText = "⏸ Pause Music";
    } else {
        music.pause();
        isPlaying = false;
        btn.innerText = "🎵 Play Music";
    }
}
window.onload = () => {
    const banner = document.getElementById("birthday-banner");

    let position = -200;
    let direction = 1;

    const bannerInterval = setInterval(() => {
        position += 2 * direction;
        banner.style.bottom = position + "px";

        // Bounce effect at center
        if (position >= 300) {
            direction = -0.3;
        }

        // Stop after going up
        if (position >= 450) {
            clearInterval(bannerInterval);
        }
    }, 10);

    startDecorations();
};

// 🎈 DECORATIONS (Hearts + Balloons)
function startDecorations() {
    const symbols = ["💖", "🎈", "🎂", "✨", "🎁", "💝"];

    setInterval(() => {
        const deco = document.createElement("div");
        deco.classList.add("decoration");

        deco.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        deco.style.left = Math.random() * 100 + "vw";
        deco.style.animationDuration = Math.random() * 3 + 3 + "s";
        deco.style.opacity = Math.random();

        document.body.appendChild(deco);

        // Remove after falling
        setTimeout(() => {
            deco.remove();
        }, 6000);
    }, 300);
}


function launchConfetti() {
    const emojis = ["🎆", "🎉", "✨", "💖", "🎈", "🎂"];

    for (let i = 0; i < 80; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.innerText = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration = Math.random() * 3 + 3 + "s";
        confetti.style.opacity = Math.random();

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 6000);
    }
}

// Run fireworks on page load
window.addEventListener("load", launchConfetti);

