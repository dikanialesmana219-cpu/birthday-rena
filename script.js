
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const letter = document.getElementById("letter");
const decorations = document.getElementById("hearts");

// MEMBUKA SURAT
openBtn.addEventListener("click", () => {
    letter.classList.add("show");
    openBtn.style.display = "none";

    createConfetti();

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// MENUTUP SURAT
closeBtn.addEventListener("click", () => {
    letter.classList.remove("show");
    openBtn.style.display = "inline-block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// BUNGA DAN DEKORASI MELAYANG
function createDecoration() {
    const item = document.createElement("div");

    item.className = "heart";

    const symbols = ["🌸", "🌷", "✨", "🎀", "🌼"];

    item.innerHTML = symbols[
        Math.floor(Math.random() * symbols.length)
    ];

    item.style.left = Math.random() * 100 + "vw";

    item.style.fontSize =
        (15 + Math.random() * 20) + "px";

    const duration = 5 + Math.random() * 5;

    item.style.animationDuration = duration + "s";

    decorations.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, duration * 1000);
}

setInterval(createDecoration, 700);

// CONFETTI ULANG TAHUN
function createConfetti() {
    const symbols = ["🎉", "🎊", "✨", "🎀", "🌸", "⭐"];

    for (let i = 0; i < 70; i++) {
        const item = document.createElement("div");

        item.innerHTML = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "vw";
        item.style.top = "-40px";
        item.style.fontSize = "20px";
        item.style.zIndex = "100";
        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        const duration = 2000 + Math.random() * 3000;

        item.animate(
            [
                {
                    transform: "translateY(0) rotate(0deg)",
                    opacity: 1
                },
                {
                    transform: "translateY(110vh) rotate(720deg)",
                    opacity: 0
                }
            ],
            {
                duration: duration,
                easing: "ease-in"
            }
        );

        setTimeout(() => {
            item.remove();
        }, duration);
    }
}
