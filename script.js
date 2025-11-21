// 🚀 Typing Animation
const text = [
    "GIS",
    "Universitas Gadjah Mada",
    "Sistem Informasi Geografis",
    "SIG UGM Student"
];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type() {
    if (count === text.length) count = 0;
    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if (index === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 1000);
    } else {
        setTimeout(type, 100);
    }
}
type();

// 🚀 Fade-in on scroll
const observers = document.querySelectorAll(".fade");

const appear = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("show");
    });
});

observers.forEach(sec => appear.observe(sec));

// 🚀 3D Tilt Card Effect
const cards = document.querySelectorAll(".tilt");

cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / 12);
        const rotateY = ((centerX - x) / 12);

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0)";
    });
});
