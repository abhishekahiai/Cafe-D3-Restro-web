// Toggle Hamburger Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    hamburger.classList.toggle("active");
});

// Menu Tabs Functionality
const tabButtons = document.querySelectorAll(".tab-btn");
const menuCategories = document.querySelectorAll(".menu-category");

tabButtons.forEach(button => {
    button.addEventListener("click", () => {
        // Remove active class from all buttons and categories
        tabButtons.forEach(btn => btn.classList.remove("active"));
        menuCategories.forEach(cat => cat.classList.remove("active"));

        // Add active class to the selected button and category
        button.classList.add("active");
        const category = button.getAttribute("data-category");
        document.getElementById(category).classList.add("active");
    });
});

// Testimonial Slider
const testimonials = document.querySelectorAll(".testimonial");
const prevBtn = document.querySelector(".slider-btn.prev");
const nextBtn = document.querySelector(".slider-btn.next");
let currentIndex = 0;

function showTestimonial(index) {
    testimonials.forEach((testimonial, i) => {
        testimonial.classList.remove("active");
        if (i === index) {
            testimonial.classList.add("active");
        }
    });
}

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentIndex);
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
});

// Modal Reservation Popup
const reservationBtn = document.querySelector('a[href="#reservation"]');
const reservationModal = document.getElementById("reservationModal");
const closeModal = document.querySelector(".close-modal");

reservationBtn.addEventListener("click", (e) => {
    e.preventDefault();
    reservationModal.style.display = "block";
});

closeModal.addEventListener("click", () => {
    reservationModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === reservationModal) {
        reservationModal.style.display = "none";
    }
});

// Newsletter and Contact Form Handling (basic confirmation)
document.getElementById("newsletterForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for subscribing to our newsletter!");
    this.reset();
});

document.getElementById("messageForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    this.reset();
});

document.getElementById("reservationForm").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Your reservation has been submitted!");
    this.reset();
    reservationModal.style.display = "none";
});
