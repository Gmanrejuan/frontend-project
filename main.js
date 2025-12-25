// Component loader function
async function loadComponent(componentName, targetId) {
    try {
        const response = await fetch(`components/${componentName}/${componentName}.html`);
        const html = await response.text();
        document.getElementById(targetId).innerHTML = html;
        
        // Load component CSS
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = `components/${componentName}/${componentName}.css`;
        document.head.appendChild(link);
        
        // Load component JS
        const script = document.createElement('script');
        script.src = `components/${componentName}/${componentName}.js`;
        document.head.appendChild(script);
        
    } catch (error) {
        console.error(`Error loading ${componentName}:`, error);
    }
}

// Initialize all components
document.addEventListener('DOMContentLoaded', async () => {
    // Load navbar first
    await loadComponent('navbar', 'navbar-placeholder');
    
    // Load other components
    await loadComponent('header-section', 'header-section-placeholder');
    await loadComponent('chart-section', 'chart-section-placeholder');
    await loadComponent('slider-section', 'slider-section-placeholder');
    await loadComponent('news-section', 'news-section-placeholder');
    await loadComponent('footer', 'footer-placeholder');
    
    // Initialize component functionality after loading
    setTimeout(() => {
        if (window.initializeHeaderSlider) window.initializeHeaderSlider();
        if (window.initializeChart) window.initializeChart();
        if (window.initializeImageSlider) window.initializeImageSlider();
        if (window.initializeNews) window.initializeNews();
        if (window.initializeFooter) window.initializeFooter();
    }, 100);
});