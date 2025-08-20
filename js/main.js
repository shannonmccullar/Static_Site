// Simple JavaScript for basic interactions

document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add active state to current navigation item
    const currentPage = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage || 
            (currentPage === '/' && link.getAttribute('href') === '/')) {
            link.style.color = '#111827';
            link.style.fontWeight = '600';
        }
    });

    // Add reading time estimate for articles
    const articleContent = document.querySelector('.article-content');
    if (articleContent) {
        const text = articleContent.textContent;
        const wordCount = text.split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / 200); // Average reading speed
        
        const readingTimeElement = document.createElement('div');
        readingTimeElement.className = 'reading-time';
        readingTimeElement.textContent = `${readingTime} min read`;
        readingTimeElement.style.cssText = 'color: #6b7280; font-size: 0.875rem; margin-top: 0.5rem;';
        
        const header = document.querySelector('.article-header');
        if (header) {
            header.appendChild(readingTimeElement);
        }
    }
});
