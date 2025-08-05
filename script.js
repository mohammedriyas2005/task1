// Scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Hover effects
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.style.color = '#f39c12';
        link.querySelector('::after').style.width = '100%';
    });
    
    link.addEventListener('mouseleave', () => {
        if (!link.classList.contains('active')) {
            link.style.color = '#ecf0f1';
        }
    });
});

// Mobile menu toggle
document.querySelector('.mobile-toggle').addEventListener('click', () => {
    document.querySelector('.nav-menu').classList.toggle('active');
    document.querySelector('.mobile-toggle').classList.toggle('active');
});

// Active link highlighting
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Close mobile menu when a link is clicked
        document.querySelector('.nav-menu').classList.remove('active');
    });
});
