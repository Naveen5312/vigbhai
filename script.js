document.addEventListener('DOMContentLoaded', () => {

    // --- Loader Logic ---
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 2000);

    // --- 3D Parallax for Hero Image ---
    const heroSection = document.getElementById('hero');
    const heroImg = document.getElementById('heroImg');
    const rings = document.querySelectorAll('.holo-ring');

    heroSection.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 25;

        // Move Image
        heroImg.style.transform = `rotateY(${xAxis}deg) rotateX(${-yAxis}deg) scale(1.05)`;

        // Move Rings (Reverse parallax for depth)
        rings.forEach((ring, index) => {
            const depth = (index + 1) * 2;
            ring.style.transform = `translateX(${xAxis * -depth}px) translateY(${yAxis * -depth}px)`;
        });
    });

    heroSection.addEventListener('mouseleave', () => {
        heroImg.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
        rings.forEach(ring => {
            ring.style.transform = `translateX(0px) translateY(0px)`;
        });
    });

    // --- Scroll Intersection Observer for Parts ---
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const parts = document.querySelectorAll('.part-card');
    parts.forEach(part => {
        observer.observe(part);
    });

    // --- Interactive Hover for Part Cards (3D Tilt) ---
    parts.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
        });
    });

    // --- Stat Bar Filling ---
    // Simple fill effect on load
    setTimeout(() => {
        const fills = document.querySelectorAll('.fill');
        fills.forEach(fill => {
            const width = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => {
                fill.style.width = width;
            }, 500);
        });
    }, 2500);

});
