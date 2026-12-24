const toggle = document.querySelector(".menu-toggle");
const nav = document.getElementById("main-nav");

document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) toggle.open = false;
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.open) {
        toggle.open = false;
        toggle.querySelector("summary").focus();
    }
});
document.addEventListener("focusin", event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) toggle.open = false;
});
matchMedia("(max-width: 1200px)").addEventListener("change", () => toggle.open = false);
