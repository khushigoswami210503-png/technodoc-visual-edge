document.addEventListener('DOMContentLoaded', function () {

    // 1. Inject Organic Blobs into Hero Section
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        const blobContainer = document.createElement('div');
        blobContainer.className = 'blob-container';

        // Create 3 blobs with different colors/animations
        const colors = [
            'linear-gradient(135deg, rgba(25, 73, 149, 0.4), rgba(79, 172, 254, 0.4))',
            'linear-gradient(135deg, rgba(255, 107, 107, 0.3), rgba(255, 255, 255, 0.2))',
            'linear-gradient(135deg, rgba(79, 172, 254, 0.3), rgba(25, 73, 149, 0.2))'
        ];

        for (let i = 0; i < 3; i++) {
            const blob = document.createElement('div');
            blob.className = 'blob'; // Defined in style.css
            // Random size between 300px and 600px
            const size = Math.random() * 300 + 300;
            blob.style.width = size + 'px';
            blob.style.height = size + 'px';
            blob.style.background = colors[i];
            blob.style.left = Math.random() * 80 + '%';
            blob.style.top = Math.random() * 80 + '%';
            blob.style.animationDelay = (i * 2) + 's';
            // Animation duration 20s to 35s
            blob.style.animationDuration = (20 + i * 5) + 's';
            blobContainer.appendChild(blob);
        }

        heroSection.prepend(blobContainer);

        // Inject Hero Image for Desktop Balance (Digital Studio Vibe) - Only on large screens
        const heroRow = heroSection.querySelector('.row');
        if (heroRow && window.innerWidth > 991) {
            // Check if we need to add a column
            // original index.php has <div class="col-lg-7">...</div> inside .row
            // We append a new col-lg-5
            const imgCol = document.createElement('div');
            imgCol.className = 'col-lg-5 d-none d-lg-flex align-items-center justify-content-center position-relative';
            imgCol.style.zIndex = '2';
            imgCol.style.height = '100%';

            // Image Logic
            imgCol.innerHTML = `
                <div class="hero-img-wrapper" style="animation: floatHero 6s ease-in-out infinite;">
                    <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
                         class="img-fluid rounded-circle shadow-lg" 
                         style="border: 8px solid rgba(255,255,255,0.3); max-width: 450px; object-fit: cover;" 
                         alt="Team Working">
                </div>
                <style>
                    @keyframes floatHero {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-20px); }
                    }
                </style>
            `;
            heroRow.appendChild(imgCol);
        }
    }

    // 2. Override AOS with Custom Reveal Logic
    const aosElements = document.querySelectorAll('[data-aos]');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');

                // Specific logic for counters (Stats)
                if (entry.target.querySelector('.display-4')) {
                    startCounters(entry.target);
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    aosElements.forEach(el => {
        el.removeAttribute('data-aos');
        el.removeAttribute('data-aos-delay');
        el.classList.add('reveal-on-scroll');

        if (el.classList.contains('col-md-4') || el.classList.contains('col-lg-4')) {
            el.style.transitionDelay = (Math.random() * 0.3) + 's';
        }

        revealObserver.observe(el);
    });

    // Also observe Hero content manually since we added classes in CSS
    const heroTitle = document.querySelector('.hero-content h1');
    if (heroTitle) revealObserver.observe(heroTitle);

    // 3. Smooth Counter Animation
    function startCounters(section) {
        const counters = section.querySelectorAll('.display-4');
        counters.forEach(counter => {
            const textContent = counter.innerText;
            const target = parseInt(textContent.replace(/[^0-9]/g, ''));
            const suffix = textContent.replace(/[0-9]/g, ''); // Extract non-numeric suffix

            if (!target && target !== 0) return;

            let count = 0;
            const duration = 2000; // 2s
            const interval = 20;
            const step = target / (duration / interval);

            const timer = setInterval(() => {
                count += step;
                if (count >= target) {
                    counter.innerText = target + (suffix || '');
                    clearInterval(timer);
                } else {
                    counter.innerText = Math.ceil(count) + (suffix || '');
                }
            }, interval);
        });
    }

    // 4. Testimonial Swipe (Basic Drag for Desktop)
    const testimonialRow = document.querySelector('.section-padding.bg-white .row.g-4');
    if (testimonialRow) {
        let isDown = false;
        let startX;
        let scrollLeft;

        testimonialRow.addEventListener('mousedown', (e) => {
            isDown = true;
            testimonialRow.style.cursor = 'grabbing';
            startX = e.pageX - testimonialRow.offsetLeft;
            scrollLeft = testimonialRow.scrollLeft;
        });

        testimonialRow.addEventListener('mouseleave', () => {
            isDown = false;
            testimonialRow.style.cursor = 'grab';
        });

        testimonialRow.addEventListener('mouseup', () => {
            isDown = false;
            testimonialRow.style.cursor = 'grab';
        });

        testimonialRow.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - testimonialRow.offsetLeft;
            const walk = (x - startX) * 2;
            testimonialRow.scrollLeft = scrollLeft - walk;
        });
    }

    // 5. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 10px 40px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.85)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
        }
    });

    // Cookie Banner Logic
    var cookieBanner = document.getElementById('cookie-banner');
    var acceptCookies = document.getElementById('accept-cookies');

    if (cookieBanner && !localStorage.getItem('cookies-accepted')) {
        setTimeout(() => cookieBanner.classList.remove('d-none'), 2000);
    }

    if (acceptCookies) {
        acceptCookies.addEventListener('click', function () {
            localStorage.setItem('cookies-accepted', 'true');
            cookieBanner.classList.add('d-none');
        });
    }
});
