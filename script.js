// ===== MOBILE HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked (for better UX)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});

// ===== SMOOTH SCROLL FOR NAV LINKS (fallback) =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== RESUME DOWNLOAD (placeholder) =====
document.getElementById('downloadResume')?.addEventListener('click', function(e) {
    e.preventDefault();
    alert('📄 Please upload your actual CV PDF and update the href in the HTML.');
    // In production, replace href="#" with href="timothy_nelson_cv.pdf"
});

// ===== CONTACT FORM (UPDATED: No e.preventDefault()) =====
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    // Show "Sending..." feedback
    const button = this.querySelector('button[type="submit"]');
    const originalText = button.textContent;
    button.textContent = 'Sending...';
    button.disabled = true;
    // Form will now submit to Formspree normally
});

// ===== SKILL BARS ANIMATION ON SCROLL (lightweight) =====
const skillFills = document.querySelectorAll('.skill-fill');
let animated = false;

function animateSkills() {
    if (animated) return;
    const triggerPoint = window.innerHeight * 0.85;
    const skillsSection = document.querySelector('.skills');
    if (!skillsSection) return;
    const rect = skillsSection.getBoundingClientRect();
    if (rect.top < triggerPoint) {
        skillFills.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.width = width;
            }, 200);
        });
        animated = true;
    }
}

window.addEventListener('scroll', animateSkills);
// Run once in case skills are already visible on load
setTimeout(animateSkills, 400);

// ===== LAZY LOADING FALLBACK for older browsers =====
if ('loading' in HTMLImageElement.prototype === false) {
    // If browser doesn't support native lazy loading, we skip (not critical)
    console.log('Native lazy loading not supported, but images will still load.');
}