// TREMCO — Interactive Enhancements

// Mobile Hamburger Menu
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('mainNav');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
});

// Close menu on link click (mobile)
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        nav.classList.remove('open');
    });
});

// Smooth scroll for nav links (fallback for browsers that don't support scroll-behavior)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const headerOffset = 90;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
    });
});

// Intersection Observer for fade-up animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all section headers and service cards
document.querySelectorAll('.section-header, .service-card, .testimonial-card, .gallery-item').forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
});

// Observe trust items
document.querySelectorAll('.trust-item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.1}s`;
    el.classList.add('fade-up');
    observer.observe(el);
});

// Quote Form Handling
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const service = document.getElementById('service').value;
        const message = document.getElementById('message').value.trim();

        if (!name || !phone) {
            alert('Please fill in your name and phone number.');
            return;
        }

        // Build WhatsApp message
        const waMessage = encodeURIComponent(
            `Hi Tremco! I'd like a quote.%0A%0A` +
            `Name: ${name}%0A` +
            `Phone: ${phone}%0A` +
            (email ? `Email: ${email}%0A` : '') +
            (service ? `Service: ${service}%0A` : '') +
            (message ? `Message: ${message}` : '')
        );

        const waUrl = `https://wa.me/27732708270?text=${waMessage}`;
        window.open(waUrl, '_blank');

        // Also show a confirmation
        alert('Thank you! Your quote request has been prepared. You will be redirected to WhatsApp to send it.');
    });
}

// Header background on scroll
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (currentScroll > 50) {
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.06)';
    }
    lastScroll = currentScroll;
});
