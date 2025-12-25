function initializeChart() {
    const bars = document.querySelectorAll('.bar');

    bars.forEach(bar => {
        const value = bar.querySelector('p').innerText;
        const fill = bar.querySelector('.fill');
        
        const maxHeight = 300;
        fill.style.height = `${(value / 100) * maxHeight}px`;
    });
}

window.initializeChart = initializeChart;