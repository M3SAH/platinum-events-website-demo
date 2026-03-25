document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Scroll Effect for Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Reveal Animations on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 3. Current Year for Footer
    document.getElementById('year').textContent = new Date().getFullYear();

    // 4. Form Submission Simulation
    const quoteForm = document.getElementById('quote-form');
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = quoteForm.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = "Sending...";
        btn.disabled = true;

        setTimeout(() => {
            alert("Thank you! Your quote request has been sent. Our team will contact you shortly.");
            quoteForm.reset();
            btn.textContent = originalText;
            btn.disabled = false;
        }, 1500);
    });

    // 5. Smooth Scroll for Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});