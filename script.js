// AOS Animation
AOS.init({
    duration: 1000,
    once: true
});

// Counter Animation
const counters = document.querySelectorAll(".counter");
counters.forEach(counter => {
    const updateCounter = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const increment = target / 100;

        if (count < target) {
            counter.innerText = Math.ceil(count + increment);
            setTimeout(updateCounter, 20);
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
});

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.style.background = "#ffffff";
        navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.1)";
    } else {
        navbar.style.background = "rgba(255,255,255,0.9)";
        navbar.style.boxShadow = "0 2px 20px rgba(0,0,0,0.08)";
    }
});

// Active nav by current page (multi-page)
(function initActiveNav() {
    const nav = document.querySelector('.nav-menu');
    if (!nav) return;

    const links = nav.querySelectorAll('a.nav-link');
    const path = window.location.pathname;

    const normalize = (p) => {
        if (!p) return '';
        p = p.replace(/\\/g, '/');
        // strip trailing slash
        if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1);
        return p;
    };

    const currentFile = (() => {
        const p = normalize(path);
        const parts = p.split('/').filter(Boolean);
        return parts.length ? parts[parts.length - 1] : 'index.html';
    })();

    links.forEach(link => {
        const href = link.getAttribute('href') || '';
        // href is expected to be relative, e.g. index.html / about.html
        const hrefFile = normalize(href.split('?')[0]);
        const hrefName = hrefFile.split('/').filter(Boolean).pop() || 'index.html';
        link.classList.toggle('active', hrefName === currentFile);
    });
})();

// Mobile nav toggle + dropdown aria updates
(function initNavToggle() {
    const toggleBtn = document.querySelector('.nav-toggle');
    const navMenu = document.getElementById('primary-nav');
    if (!toggleBtn || !navMenu) return;

    const setExpanded = (expanded) => {
        toggleBtn.setAttribute('aria-expanded', String(expanded));
        navMenu.classList.toggle('open', expanded);
    };

    toggleBtn.addEventListener('click', () => {
        const isOpen = navMenu.classList.contains('open');
        setExpanded(!isOpen);
    });

    // Close on link click (mobile)
    navMenu.addEventListener('click', (e) => {
        const a = e.target.closest('a');
        if (!a) return;
        // Only close for non-dropdown items
        setExpanded(false);
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.classList.contains('open')) return;
        const clickedToggle = e.target.closest('.nav-toggle');
        const clickedInside = e.target.closest('#primary-nav');
        if (clickedToggle || clickedInside) return;
        setExpanded(false);
    });
})();


const hideLoader = () => {
    const loader = document.getElementById('page-loader');
    if (!loader) return;
    loader.style.transition = 'opacity .35s ease, visibility .35s ease';
    loader.style.opacity = '0';
    setTimeout(() => {
        loader.style.display = 'none';
    }, 380);
};

window.addEventListener('load', hideLoader);
window.addEventListener('DOMContentLoaded', hideLoader);

// Hero video fallback
(function initHeroVideoFallback(){
    const v = document.getElementById('heroVideo');
    if (!v) return;

    const showPosterOnly = () => {
        // Hide the video element; the poster will remain as background image (browser renders poster when paused/hidden)
        v.style.display = 'none';
    };

    v.addEventListener('error', showPosterOnly);

    // Some browsers may fail silently: if it never starts, fallback.
    let started = false;
    v.addEventListener('playing', () => { started = true; });

    setTimeout(() => {
        if (!started) showPosterOnly();
    }, 4500);
})();

// Contact Form
const form = document.querySelector(".contact-form");
if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");
        let valid = true;

        inputs.forEach(input => {
            if (input.value.trim() === "") {
                valid = false;
                input.style.border = "2px solid red";
            } else {
                input.style.border = "none";
            }
        });

        if (valid) {
            alert("Thank you! Your message has been submitted successfully.");
            form.reset();
        }
    });
}

// Scroll To Top Button
const topBtn = document.createElement("button");
topBtn.innerHTML = "↑";
topBtn.classList.add("top-btn");
document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Testimonials Slider
(function initTestimonials() {
    const quotes = [
        { stars: "★★★★★", quote: "Professional testing services.", by: "- Tata Steel" },
        { stars: "★★★★★", quote: "Accurate reports delivered fast with excellent support.", by: "- L&T" },
        { stars: "★★★★★", quote: "Reliable NDT inspection and asset integrity guidance.", by: "- Reliance" },
        { stars: "★★★★★", quote: "Certified processes and clear documentation.", by: "- JSW" }
    ];

    const slideEl = document.getElementById('testiSlide');
    const quoteEl = document.getElementById('testiQuote');
    const byEl = document.getElementById('testiBy');
    const dotsEl = document.getElementById('testiDots');
    const prevBtn = document.getElementById('prevTesti');
    const nextBtn = document.getElementById('nextTesti');
    const starsEl = slideEl ? slideEl.querySelector('.stars') : null;

    if (!slideEl || !quoteEl || !byEl || !dotsEl || !prevBtn || !nextBtn || !starsEl) return;

    let index = 0;
    let timer = null;

    const renderDots = () => {
        dotsEl.innerHTML = '';
        quotes.forEach((_, i) => {
            const d = document.createElement('div');
            d.className = 'dot' + (i === index ? ' active' : '');
            d.addEventListener('click', () => {
                index = i;
                update();
                restart();
            });
            dotsEl.appendChild(d);
        });
    };

    const update = () => {
        const item = quotes[index];
        starsEl.textContent = item.stars;
        quoteEl.textContent = `“${item.quote}”`;
        byEl.textContent = item.by;

        const dots = dotsEl.querySelectorAll('.dot');
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
    };

    const next = () => {
        index = (index + 1) % quotes.length;
        update();
    };

    const prev = () => {
        index = (index - 1 + quotes.length) % quotes.length;
        update();
    };

    const restart = () => {
        if (timer) clearInterval(timer);
        timer = setInterval(next, 5000);
    };

    prevBtn.addEventListener('click', () => { prev(); restart(); });
    nextBtn.addEventListener('click', () => { next(); restart(); });

    renderDots();
    update();
    restart();
})();

// FAQ Accordion
(function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(item => {
        const btn = item.querySelector('.faq-q');
        const ans = item.querySelector('.faq-a');
        if (!btn || !ans) return;

        btn.addEventListener('click', () => {
            const alreadyOpen = item.classList.contains('active');
            items.forEach(i => i.classList.remove('active'));
            if (!alreadyOpen) item.classList.add('active');
        });
    });
})();

