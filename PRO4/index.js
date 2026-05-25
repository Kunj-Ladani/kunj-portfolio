// Wishlist toggle
document.querySelectorAll(".wishlist").forEach(btn => {
    btn.addEventListener("click", () => {

        if (btn.classList.contains("active")) {

            // Unfilled heart
            btn.innerHTML = "♡";
            btn.style.color = "white";
            btn.classList.remove("active");

        } else {

            // Filled heart
            btn.innerHTML = '<i class="fa-solid fa-heart" style="color:#ff0000;"></i>';
            btn.classList.add("active");

        }

    });
});


// Slider functionality
const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
let currentIndex = 0;
let slideInterval;

// Function to show slide
function showSlide(index) {
    slides.forEach((slide, i) => {
        slide.classList.remove("active");
        if(i === index) slide.classList.add("active");
    });
}

// Show next slide
function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
}

// Show previous slide
function prevSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide(currentIndex);
}

// Event listeners
nextBtn.addEventListener("click", () => { nextSlide(); resetInterval(); });
prevBtn.addEventListener("click", () => { prevSlide(); resetInterval(); });

// Auto slide every 5 seconds
function startInterval() { slideInterval = setInterval(nextSlide, 5000); }
function resetInterval() { clearInterval(slideInterval); startInterval(); }

// Initialize
showSlide(currentIndex);
startInterval();
