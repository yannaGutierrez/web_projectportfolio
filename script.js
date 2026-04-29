// 🌟 Enhanced Portfolio Interactions
document.addEventListener('DOMContentLoaded', function() {
    
    // 🎯 Smooth scrolling with offset for fixed navbar
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const navbarHeight = 80; // Fixed navbar height
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 🌈 Dynamic navbar scroll effects
    let ticking = false;
    function updateNavbar() {
        const navbar = document.querySelector('.navbar');
        const scrolled = window.scrollY;
        
        if (scrolled > 100) {
            navbar.style.background = 'rgba(255,255,255,0.98)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)';
            navbar.style.borderBottom = '1px solid rgba(255,255,255,0.2)';
        } else {
            navbar.style.background = 'rgba(255,255,255,0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)';
            navbar.style.borderBottom = 'none';
        }
        
        // Active nav link highlighting
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrolled >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
        setTimeout(() => { ticking = false; }, 10);
    });

    // 📧 Professional contact form with EmailJS fallback
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const form = e.target;
            const messageEl = document.getElementById('formMessage');
            const submitBtn = form.querySelector('button[type="submit"]');
            
            // Loading state
            const originalText = submitBtn.textContent;
            submitBtn.innerHTML = '📤 Sending...';
            submitBtn.disabled = true;
            messageEl.textContent = '';
            
            try {
                // Get form data
                const formData = new FormData(form);
                const name = formData.get('name') || 'Anonymous';
                const email = formData.get('email');
                const message = formData.get('message');
                
                // Option 1: EmailJS (Recommended - Free)
                // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
                //     from_name: name,
                //     from_email: email,
                //     message: message
                // }).then(() => {
                //     showSuccess();
                // }).catch(() => {
                //     showError();
                // });
                
                // Option 2: Simple success (for demo)
                await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API call
                
                showSuccess();
                
            } catch (error) {
                console.error('Form error:', error);
                showError();
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // 💫 Success/Error messages
    function showSuccess() {
        const messageEl = document.getElementById('formMessage');
        messageEl.innerHTML = '✅ <strong>Message Sent!</strong><br>Thank you! I\'ll reply within 24 hours.';
        messageEl.style.color = '#10b981';
        messageEl.classList.add('success');
        contactForm.reset();
        
        // Scroll to message
        messageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function showError() {
        const messageEl = document.getElementById('formMessage');
        messageEl.innerHTML = '❌ <strong>Oops!</strong><br>Email me directly at aliciasophiareinagutierrez@gmail.com';
        messageEl.style.color = '#ef4444';
        messageEl.classList.add('error');
    }

    // 🎨 Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animate project cards & skill groups
    document.querySelectorAll('.project-card, .skill-group').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        observer.observe(el);
    });

    // 📱 Mobile menu toggle (if needed)
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 👆 Copy email to clipboard
    document.querySelectorAll('.contact-link[href^="mailto:"]').forEach(link => {
        link.addEventListener('click', async (e) => {
            e.preventDefault();
            try {
                await navigator.clipboard.writeText(link.href.replace('mailto:', ''));
                const originalText = link.textContent;
                link.textContent = '📋 Copied!';
                setTimeout(() => {
                    link.textContent = originalText;
                }, 2000);
            } catch (err) {
                window.location.href = link.href;
            }
        });
    });

    // 🌟 Performance: Preload critical images
    if (document.querySelector('.hero-image')) {
        const img = new Image();
        img.src = 'profile.jpg';
    }
});