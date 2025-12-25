function initializeImageSlider() {
    const slidesContainer = document.querySelector('.slides');
    const slides = document.querySelectorAll('.third');
    const prevBtn = document.getElementById('prevImgBtn');
    const nextBtn = document.getElementById('nextImgBtn');
    
    let currentSlide = 0;
    const totalSlides = slides.length;

    function updateSlider() {
        const translateX = -currentSlide * 100;
        slidesContainer.style.transform = `translateX(${translateX}%)`;
        
        // Update button states
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;
    }

    function nextSlide() {
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateSlider();
        }
    }

    function prevSlide() {
        if (currentSlide > 0) {
            currentSlide--;
            updateSlider();
        }
    }

    // Event listeners
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Initialize
    updateSlider();

    // Optional: Auto-slide functionality (uncomment if needed)
    // setInterval(() => {
    //     if (currentSlide < totalSlides - 1) {
    //         nextSlide();
    //     } else {
    //         currentSlide = 0;
    //         updateSlider();
    //     }
    // }, 5000);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeImageSlider);