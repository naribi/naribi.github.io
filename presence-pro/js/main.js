// ============================================
// PRESENCE PRO — Landing Page Main JS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ==================== AOS INIT ====================
    AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
    });

    // ==================== NAVBAR SCROLL ====================
    const navbar = document.getElementById('mainNav');
    
    function handleScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // ==================== SMOOTH SCROLL ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
                // Close mobile nav
                const navCollapse = document.getElementById('navbarNav');
                if (navCollapse.classList.contains('show')) {
                    bootstrap.Collapse.getInstance(navCollapse)?.hide();
                }
            }
        });
    });

    // ==================== ACTIVE NAV LINK ====================
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveNav() {
        const scrollPos = window.scrollY + 120;
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav-link[href="#${id}"]`);
            
            if (link) {
                if (scrollPos >= top && scrollPos < top + height) {
                    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);

    // ==================== COUNTER ANIMATION ====================
    const counters = document.querySelectorAll('.stat-value[data-count]');
    let countersAnimated = false;
    
    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2000;
            const startTime = performance.now();
            
            function update(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease-out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(eased * target);
                
                counter.textContent = current.toLocaleString();
                
                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }
            
            requestAnimationFrame(update);
        });
    }
    
    // Trigger counter animation when stats section is in view
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    countersAnimated = true;
                    animateCounters();
                }
            });
        }, { threshold: 0.3 });
        
        observer.observe(statsSection);
    }

    // ==================== LANGUAGE SWITCHING ====================
    let currentLang = localStorage.getItem('pp_lang') || 'fr';
    
    // Apply language on load
    if (currentLang !== 'fr') {
        applyLanguage(currentLang);
    }
    updateLangButton(currentLang);
});

// ==================== LANGUAGE FUNCTIONS ====================
function setLanguage(lang) {
    localStorage.setItem('pp_lang', lang);
    applyLanguage(lang);
    updateLangButton(lang);
}

function applyLanguage(lang) {
    const t = translations[lang];
    if (!t) return;
    
    // Set direction for Arabic
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', lang);
    }
    
    // Apply translations to all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            // Check if the translation contains HTML
            if (t[key].includes('<')) {
                el.innerHTML = t[key];
            } else {
                el.textContent = t[key];
            }
        }
    });
}

function updateLangButton(lang) {
    const btn = document.getElementById('langBtn');
    if (!btn) return;
    
    const flags = {
        fr: '🇫🇷 FR',
        en: '🇬🇧 EN',
        ar: '🇸🇦 AR'
    };
    
    btn.textContent = flags[lang] || flags.fr;
}

// ==================== PARALLAX EFFECT ====================
window.addEventListener('scroll', function() {
    const scrolled = window.scrollY;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.1 + (index * 0.05);
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ==================== REGION SWITCHING (PRICING) ====================
let currentRegion = 'dz';

function switchRegion(region) {
    currentRegion = region;
    
    // Update toggle buttons
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-region') === region);
    });
    
    // Update dynamic prices
    document.querySelectorAll('.price-dynamic').forEach(el => {
        const val = el.getAttribute('data-' + region);
        if (val) el.textContent = val;
    });
    
    // Update dynamic saving badges
    document.querySelectorAll('.saving-dynamic').forEach(el => {
        const val = el.getAttribute('data-' + region);
        if (val) el.textContent = val;
    });
    
    // Toggle payment info
    const payDZ = document.getElementById('paymentDZ');
    const payIntl = document.getElementById('paymentIntl');
    if (payDZ) payDZ.style.display = region === 'dz' ? '' : 'none';
    if (payIntl) payIntl.style.display = region === 'intl' ? '' : 'none';
}
