const btn = document.getElementById("openBtn");
const content = document.getElementById("content");

btn.addEventListener("click", () => {
    btn.style.display = "none";
    content.classList.remove("hidden");
});
