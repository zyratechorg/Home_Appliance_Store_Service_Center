const safeGet = (key) => {
    try {
        return window.localStorage.getItem(key);
    } catch (e) {
        return null;
    }
};

// Apply persisted UI preferences globally (all pages using main.js)
(() => {
    const savedDirection = safeGet('site-direction');
    document.documentElement.setAttribute('dir', savedDirection === 'rtl' ? 'rtl' : 'ltr');

    const savedTheme = safeGet('site-theme');
    const isDark = savedTheme === 'dark';
    document.body.classList.toggle('theme-dark', isDark);

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.textContent = isDark ? 'Light' : 'Theme';
    }

    const rtlToggle = document.getElementById('rtl-toggle');
    if (rtlToggle) {
        rtlToggle.textContent = document.documentElement.getAttribute('dir') === 'rtl' ? 'LTR' : 'RTL';
    }
})();

window.toggleTheme = function toggleTheme() {
    const isDark = !document.body.classList.contains('theme-dark');
    document.body.classList.toggle('theme-dark', isDark);

    try {
        window.localStorage.setItem('site-theme', isDark ? 'dark' : 'light');
    } catch (e) {
        // Ignore localStorage write errors.
    }

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.textContent = isDark ? 'Light' : 'Theme';
    }
};

window.toggleRTL = function toggleRTL() {
    const isRTL = document.documentElement.getAttribute('dir') === 'rtl';
    const nextDirection = isRTL ? 'ltr' : 'rtl';
    document.documentElement.setAttribute('dir', nextDirection);

    try {
        window.localStorage.setItem('site-direction', nextDirection);
    } catch (e) {
        // Ignore localStorage write errors.
    }

    const rtlToggle = document.getElementById('rtl-toggle');
    if (rtlToggle) {
        rtlToggle.textContent = nextDirection === 'rtl' ? 'LTR' : 'RTL';
    }
};

// Initialize AOS (guarded)
if (window.AOS) {
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: 'ease-out-cubic'
    });
}

// GSAP Animations
document.addEventListener('DOMContentLoaded', () => {
    // Hero Entrance
    if (window.gsap && document.querySelector(".hero-content > *")) {
        gsap.from(".hero-content > *", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out"
        });
    }

    // Spark Trail
    const createSpark = (e) => {
        const spark = document.createElement('div');
        spark.className = 'fixed pointer-events-none text-sage/20 z-[60]';
        spark.innerHTML = '<i class="fas fa-bolt"></i>';
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.fontSize = `${Math.random() * 20 + 10}px`;
        spark.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        document.body.appendChild(spark);
        
        if (window.gsap) {
            gsap.to(spark, {
                opacity: 0,
                y: -50,
                duration: 1,
                onComplete: () => spark.remove()
            });
        } else {
            spark.remove();
        }
    };

    // Optional: Only enable spark trail on specific elements or sparingly
    // window.addEventListener('mousemove', _.throttle(createSpark, 100));
});

// Navbar Logic
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled', 'py-4');
        navbar.classList.remove('py-6');
    } else {
        navbar.classList.remove('scrolled', 'py-4');
        navbar.classList.add('py-6');
    }
});

// Active nav link state (desktop + mobile)
const applyActiveNavState = () => {
    const fileName = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const activeByPage = {
        'index.html': 'index.html',
        'home-2.html': 'home-2.html',
        'about.html': 'about.html',
        'gallery.html': 'gallery.html',
        'service.html': 'service.html',
        'contact.html': 'contact.html'
    };

    const activeHref = activeByPage[fileName] || null;

    document.querySelectorAll('#navbar .nav-link').forEach((link) => {
        link.classList.remove('text-caramel');
        if (activeHref && link.getAttribute('href') === activeHref) {
            link.classList.add('text-caramel');
        }
    });

    document.querySelectorAll('#mobile-menu a[href]').forEach((link) => {
        link.classList.remove('text-caramel');
        if (activeHref && link.getAttribute('href') === activeHref) {
            link.classList.add('text-caramel');
        }
    });
};

applyActiveNavState();

// Mobile Menu
const mobileBtn = document.getElementById('mobile-menu-btn');
let mobileMenu = document.getElementById('mobile-menu');

if (!mobileMenu) {
    mobileMenu = document.createElement('div');
    mobileMenu.id = 'mobile-menu';
    mobileMenu.className = 'fixed inset-0 bg-charcoal/95 backdrop-blur-xl z-[100] flex flex-col items-center justify-start pt-24 pb-10 gap-6 text-xl text-white overflow-y-auto transform translate-x-full transition-transform duration-500 hidden';
    mobileMenu.innerHTML = `
        <button class="absolute top-10 right-10 text-4xl" id="close-menu">
            <i class="fas fa-times"></i>
        </button>
        <a href="index.html" class="hover:text-caramel transition-colors">Home 1</a>
        <a href="home-2.html" class="hover:text-caramel transition-colors">Home 2</a>
        <a href="about.html" class="hover:text-caramel transition-colors">About</a>
        <a href="gallery.html" class="hover:text-caramel transition-colors">Gallery</a>
        <a href="service.html" class="hover:text-caramel transition-colors">Services</a>
        <a href="contact.html" class="hover:text-caramel transition-colors">Contact</a>
        <div class="mt-4 flex items-center gap-3">
            <a href="login.html" class="inline-flex items-center justify-center rounded-full bg-caramel px-5 py-2 text-sm font-semibold text-white shadow-md transition-all hover:bg-caramel/90">Login</a>
            <button type="button" onclick="toggleRTL()" class="inline-flex items-center justify-center rounded-full border border-caramel bg-white/90 px-4 py-2 text-sm font-semibold text-caramel shadow-sm transition-all hover:bg-caramel hover:text-white">RTL</button>
            <button type="button" onclick="toggleTheme()" class="inline-flex items-center justify-center rounded-full border border-caramel bg-white/90 px-4 py-2 text-sm font-semibold text-caramel shadow-sm transition-all hover:bg-caramel hover:text-white">Theme</button>
        </div>
    `;
    document.body.appendChild(mobileMenu);
}

applyActiveNavState();

if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('hidden');
        setTimeout(() => mobileMenu.classList.remove('translate-x-full'), 10);
    });
}

document.addEventListener('click', (e) => {
    if (e.target.id === 'close-menu' || e.target.closest('#close-menu')) {
        mobileMenu.classList.add('translate-x-full');
        setTimeout(() => mobileMenu.classList.add('hidden'), 500);
    }
});

// Appliance Card Hover Sound (Optional/Mock)
const applianceCards = document.querySelectorAll('.appliance-card');
applianceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // play hum sound logic here
    });
});

// ==========================================
// Premium Text Animations Initializer
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // 1. Hero Heading Split Text Reveal + Gradient Shimmer
    const heroH1 = document.querySelector('section h1') || document.querySelector('h1');
    if (heroH1) {
        heroH1.classList.add('hero-gradient-shimmer');
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const content = heroH1.innerHTML;
            const lines = content.split(/<br\s*\/?>/i);
            const wrappedLines = lines.map(line => {
                const tempDiv = document.createElement('div');
                tempDiv.innerHTML = line;
                const walker = document.createTreeWalker(tempDiv, NodeFilter.SHOW_TEXT, null, false);
                let node;
                const nodesToReplace = [];
                while (node = walker.nextNode()) {
                    nodesToReplace.push(node);
                }
                nodesToReplace.forEach(textNode => {
                    const words = textNode.nodeValue.split(/(\s+)/);
                    const fragment = document.createDocumentFragment();
                    words.forEach(word => {
                        if (word.trim() === '') {
                            fragment.appendChild(document.createTextNode(word));
                        } else {
                            const wrap = document.createElement('span');
                            wrap.className = 'split-text-word-wrap';
                            const inner = document.createElement('span');
                            inner.className = 'split-text-word';
                            inner.textContent = word;
                            wrap.appendChild(inner);
                            fragment.appendChild(wrap);
                        }
                    });
                    textNode.parentNode.replaceChild(fragment, textNode);
                });
                return tempDiv.innerHTML;
            });
            heroH1.innerHTML = wrappedLines.join('<br>');
        }
    }

    // 2. Hero Subheading: Fade Up
    const heroP = heroH1 ? heroH1.parentElement.querySelector('p') : null;
    if (heroP) {
        heroP.classList.add('hero-subheading-fade-up');
    }

    // 3. Hero Keywords: Rotating Text
    const heroAccent = document.querySelector('section .font-accent') || document.querySelector('.font-accent');
    if (heroAccent) {
        const text = heroAccent.textContent.trim();
        if (text.includes('Engineered for')) {
            heroAccent.innerHTML = `Engineered for <span class="relative inline-block font-bold text-sage" id="hero-keywords-rotator"></span>`;
        } else if (text.includes('Smart, Reliable')) {
            heroAccent.innerHTML = `Smart, Reliable, <span class="relative inline-block font-bold text-sage" id="hero-keywords-rotator"></span>`;
        } else {
            heroAccent.innerHTML = `${text} / <span class="relative inline-block font-bold text-sage" id="hero-keywords-rotator"></span>`;
        }
        
        const rotator = document.getElementById('hero-keywords-rotator');
        if (rotator) {
            const keywords = ["Refrigerators", "Washing Machines", "Air Conditioners", "Microwaves", "Smart Appliances"];
            let idx = 0;
            const activeSpan = document.createElement('span');
            activeSpan.className = 'rotating-keyword-span active';
            activeSpan.textContent = keywords[idx];
            rotator.appendChild(activeSpan);

            setInterval(() => {
                const currentSpan = rotator.querySelector('.active');
                if (currentSpan) {
                    currentSpan.classList.remove('active');
                    currentSpan.classList.add('exit');
                    setTimeout(() => currentSpan.remove(), 400);
                }
                idx = (idx + 1) % keywords.length;
                const newSpan = document.createElement('span');
                newSpan.className = 'rotating-keyword-span active';
                newSpan.textContent = keywords[idx];
                rotator.appendChild(newSpan);
            }, 2500);
        }
    }

    // 4. Section headings: Blur Reveal on scroll
    const sectionHeadings = document.querySelectorAll('h2');
    const blurObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                blurObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    sectionHeadings.forEach(heading => {
        heading.classList.add('blur-reveal-heading');
        blurObserver.observe(heading);
    });

    // 5. Card titles: Fade Up with stagger animation
    const cardTitles = document.querySelectorAll('.grid h3, .grid h4, .appliance-card h3, .glass-card h3');
    cardTitles.forEach(title => {
        title.classList.add('card-title-stagger');
    });

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const container = entry.target;
                const titles = container.querySelectorAll('.card-title-stagger');
                titles.forEach((title, idx) => {
                    title.style.transitionDelay = `${idx * 0.08}s`;
                    title.classList.add('active');
                });
                cardObserver.unobserve(container);
            }
        });
    }, { threshold: 0.1 });

    const cardContainers = document.querySelectorAll('.grid, .flex, section');
    cardContainers.forEach(container => {
        if (container.querySelector('.card-title-stagger')) {
            cardObserver.observe(container);
        }
    });

    // 6. Statistics: Animated counting numbers
    const statsElements = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let node;
    while (node = walker.nextNode()) {
        const val = node.nodeValue.trim();
        if (/^\d+(\.\d+)?(k\+?|%|\+)?$/i.test(val) || val === '24/7') {
            const parent = node.parentNode;
            if (parent && !['SCRIPT', 'STYLE', 'BUTTON', 'A', 'H1', 'H2'].includes(parent.tagName)) {
                statsElements.push(parent);
            }
        }
    }

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const targetStr = el.dataset.targetVal;
                
                if (targetStr === '24/7') {
                    let current = 0;
                    const interval = setInterval(() => {
                        current++;
                        el.textContent = `${current}/7`;
                        if (current >= 24) {
                            el.textContent = '24/7';
                            clearInterval(interval);
                        }
                    }, 40);
                } else {
                    const matchNum = targetStr.match(/[\d\.]+/);
                    if (matchNum) {
                        const numberPart = parseFloat(matchNum[0]);
                        const suffix = targetStr.replace(/[\d\.]+/, '');
                        const isDecimal = targetStr.includes('.');
                        let start = 0;
                        const duration = 1500;
                        const startTime = performance.now();

                        function update(now) {
                            const elapsed = now - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            const easeProgress = progress * (2 - progress);
                            const currentVal = start + easeProgress * numberPart;
                            el.textContent = (isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal)) + suffix;
                            if (progress < 1) {
                                requestAnimationFrame(update);
                            } else {
                                el.textContent = targetStr;
                            }
                        }
                        requestAnimationFrame(update);
                    }
                }
                statsObserver.unobserve(el);
            }
        });
    }, { threshold: 0.1 });

    statsElements.forEach(el => {
        const valText = el.textContent.trim();
        el.dataset.targetVal = valText;
        if (valText === '24/7') {
            el.textContent = '0/7';
        } else {
            el.textContent = valText.replace(/[\d\.]+/, '0');
        }
        statsObserver.observe(el);
    });

    // 7. CTA headings: Glow Pulse effect
    const ctaHeadings = document.querySelectorAll('section.bg-caramel h2, section.bg-charcoal h2, .cta-section h2, .cta-container h2');
    ctaHeadings.forEach(heading => {
        heading.classList.add('cta-glow-pulse');
    });

    // 8. FAQ headings: Slide Reveal
    const faqHeadings = document.querySelectorAll('.faq-item h3, .faq-container h3, accordion h3, .faq-question button');
    const faqObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                faqObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    faqHeadings.forEach(faq => {
        faq.classList.add('faq-slide-reveal');
        if (!faq.querySelector('span')) {
            const innerHTML = faq.innerHTML;
            faq.innerHTML = `<span>${innerHTML}</span>`;
        }
        faqObserver.observe(faq);
    });

    // 9. Footer headings: Soft Fade In
    const footerHeadings = document.querySelectorAll('footer h3, footer h4');
    const footerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                footerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    footerHeadings.forEach(heading => {
        heading.classList.add('footer-heading-fade');
        footerObserver.observe(heading);
    });

    // Back to Top Button
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(backToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
