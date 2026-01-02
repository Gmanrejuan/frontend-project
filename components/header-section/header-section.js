// loadComponent function is handled by main.js

document.addEventListener('DOMContentLoaded', async () => {
    // Component loading is handled by main.js
    // Just initialize header slider when ready
    setTimeout(() => {
        if (window.initializeHeaderSlider) window.initializeHeaderSlider();
    }, 200);
});

function initializeHeaderSlider() {
    const cards = document.querySelector('.cards');
    const totalCards = document.querySelectorAll('.card').length;
    const visibleCards = 4;

    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let index = 0;

    function updateSlider() {
        const cardWidth = cards.children[0].offsetWidth + 16;
        cards.style.transform = `translateX(-${index * cardWidth}px)`;
    }

    function next() {
        if (index < totalCards - visibleCards) {
            index++;
        } else {
            index = 0;
        }
        updateSlider();
    }

    function prev() {
        if (index > 0) {
            index--;
        } else {
            index = totalCards - visibleCards;
        }
        updateSlider();
    }

    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    let autoSlide = setInterval(next, 3000);

    document.querySelector('.slider-container').addEventListener('mouseenter', () => {
        clearInterval(autoSlide);
    });

    document.querySelector('.slider-container').addEventListener('mouseleave', () => {
        autoSlide = setInterval(next, 3000);
    });
}

// Export for use in main.js
window.initializeHeaderSlider = initializeHeaderSlider;