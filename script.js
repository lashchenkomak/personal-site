const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

const savedTheme = localStorage.getItem("personal_site_theme");

if (savedTheme === "dark") {
    document.body.classList.remove("light-theme");
    document.body.classList.add("dark-theme");
    if (themeToggle) {
        themeToggle.textContent = "Light mode";
    }
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        document.body.classList.toggle("light-theme");

        const isDark = document.body.classList.contains("dark-theme");
        themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
        localStorage.setItem("personal_site_theme", isDark ? "dark" : "light");
    });
}

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        nav.classList.toggle("open");
    });

    nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            nav.classList.remove("open");
        });
    });
}

const slides = document.querySelectorAll(".slide");
const prevSlide = document.getElementById("prevSlide");
const nextSlide = document.getElementById("nextSlide");
const slideCounter = document.getElementById("slideCounter");

let currentSlide = 0;

function showSlide(index) {
    if (!slides.length) {
        return;
    }

    slides.forEach((slide) => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

    if (slideCounter) {
        slideCounter.textContent = `${index + 1} / ${slides.length}`;
    }
}

function goToNextSlide() {
    if (!slides.length) {
        return;
    }

    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function goToPrevSlide() {
    if (!slides.length) {
        return;
    }

    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

if (nextSlide) {
    nextSlide.addEventListener("click", goToNextSlide);
}

if (prevSlide) {
    prevSlide.addEventListener("click", goToPrevSlide);
}

if (slides.length) {
    showSlide(currentSlide);
    setInterval(goToNextSlide, 4000);
}