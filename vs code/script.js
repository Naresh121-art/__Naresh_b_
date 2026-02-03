const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// YES button runs away 😈
yesBtn.addEventListener("mouseover", () => {
    const x = Math.random() * 250;
    const y = Math.random() * 80;

    yesBtn.style.left = x + "px";
    yesBtn.style.top = y + "px";
});

// NO button click 😢
noBtn.addEventListener("click", () => {
    alert("Oh no 😢 But my heart still says YES ❤️");
});

// 💖 Falling decorations
setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerText = "💖";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}, 300);