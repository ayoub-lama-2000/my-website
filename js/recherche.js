const searchBtn = document.getElementById("search-btn");
const overlay = document.getElementById("search-overlay");
const closeBtn = document.getElementById("close-search");
const input = document.getElementById("search-input");

searchBtn.addEventListener("click", () => {
    overlay.style.display = "flex";
    input.focus();
});

closeBtn.addEventListener("click", () => {
    overlay.style.display = "none";
});

input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && input.value.trim() !== "") {
        window.location.href = `boutique.html?search=${encodeURIComponent(input.value)}`;
    }
});
const searchIcon = document.querySelector(".search-icon");

searchIcon.addEventListener("click", () => {
    if (input.value.trim() !== "") {
        window.location.href = `boutique.html?search=${encodeURIComponent(input.value)}`;
    }
});

