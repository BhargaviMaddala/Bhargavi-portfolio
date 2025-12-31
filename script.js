// Dark Mode
document.getElementById("darkModeBtn").onclick = () => {
    document.body.classList.toggle("dark");
};

// Typing Effect
const text = "Embedded Systems | IoT | Software & Hardware Development";
let i = 0;
function typing() {
    if (i < text.length) {
        document.querySelector(".typing").textContent += text.charAt(i++);
        setTimeout(typing, 80);
    }
}
typing();

// Scroll Reveal
window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
            el.classList.add("active");
        }
    });
});
