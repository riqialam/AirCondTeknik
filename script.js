/* ================= HERO SLIDER ================= */
const slides = document.querySelectorAll(".slide");
let currentSlide = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

document.querySelector(".next").addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
});

document.querySelector(".prev").addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
});

setInterval(() => {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}, 5000);

/* ================= STICKY NAVBAR ================= */
const header = document.querySelector(".header");
const stickyOffset = header.offsetTop;

window.addEventListener("scroll", () => {
    if (window.pageYOffset > stickyOffset) {
        header.classList.add("sticky");
    } else {
        header.classList.remove("sticky");
    }
});

/* ================= TESTIMONI SLIDER ================= */
const testimonials = document.querySelectorAll(".testimonial");
let testimonialIndex = 0;

setInterval(() => {
    testimonials.forEach(t => t.classList.remove("active"));
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    testimonials[testimonialIndex].classList.add("active");
}, 4000);

/* ================= TOUCH ANIMATION ================= */
const interactiveBoxes = document.querySelectorAll(
    ".service-box, .feature-box"
);

interactiveBoxes.forEach(box => {
    box.addEventListener("touchstart", () => {
        box.style.transform = "translateY(-10px)";
        box.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
    });

    box.addEventListener("touchend", () => {
        box.style.transform = "translateY(0)";
        box.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    });
});

/* ================= SCROLL FADE-UP ================= */
const fadeElements = document.querySelectorAll(".fade-up");

const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

fadeElements.forEach(el => fadeObserver.observe(el));


/* ================= CLICK DETAIL LAYANAN ================= */
document.querySelectorAll(".service-box").forEach(box => {
    box.addEventListener("click", () => {
        const detail = box.dataset.detail;
        alert(detail);
    });
});


/* ================= MAP SCROLL ANIMATION ================= */
const map = document.querySelector(".map-animate");

const mapObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.3 });

if (map) {
    mapObserver.observe(map);
}

