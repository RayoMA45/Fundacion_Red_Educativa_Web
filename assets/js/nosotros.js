document.addEventListener('DOMContentLoaded', () => {
    // 1. Menú Desktop
    const btnOferta = document.getElementById('btnOfertaDesktop');
    const submenu = document.getElementById('desktopSubmenu');
    if (btnOferta && submenu) {
        btnOferta.addEventListener('click', (e) => {
            e.stopPropagation();
            submenu.style.display = submenu.style.display === 'block' ? 'none' : 'block';
        });
        document.addEventListener('click', (e) => {
            if (!btnOferta.contains(e.target) && !submenu.contains(e.target)) {
                submenu.style.display = 'none';
            }
        });
    }

    // 2. Menú Móvil
    const mobileToggle = document.getElementById('mobileMenuToggle');
    const mobilePanel = document.getElementById('mobileMenuPanel');
    if (mobileToggle && mobilePanel) {
        mobileToggle.addEventListener('click', () => {
            mobilePanel.style.display = mobilePanel.style.display === 'block' ? 'none' : 'block';
        });
    }

    const mobileOfertaBtn = document.getElementById('mobileOfertaBtn');
    const mobileSubmenuDiv = document.getElementById('mobileSubmenuList');
    const mobileChevron = document.getElementById('mobileChevron');
    if (mobileOfertaBtn && mobileSubmenuDiv) {
        mobileOfertaBtn.addEventListener('click', () => {
            const isVisible = mobileSubmenuDiv.style.display === 'block';
            mobileSubmenuDiv.style.display = isVisible ? 'none' : 'block';
            if (mobileChevron) {
                mobileChevron.style.transform = isVisible ? 'rotate(0deg)' : 'rotate(180deg)';
            }
        });
    }

    window.addEventListener('resize', () => {
        if (window.innerWidth > 992 && mobilePanel) mobilePanel.style.display = 'none';
        if (submenu) submenu.style.display = 'none';
    });

    // 3. Contador animado adaptado al nuevo diseño (.stats-number / .impact-hero-card)
    const contadorElement = document.querySelector('.stats-number');
    const statsCard = document.querySelector('.impact-hero-card');
    let animado = false;

    if (contadorElement && statsCard && 'IntersectionObserver' in window) {
        const end = parseInt(contadorElement.getAttribute('data-target'), 10) || 46823;
        contadorElement.innerText = '0';

        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animado) {
                    animado = true;
                    const duration = 2000;
                    const startTime = performance.now();

                    const updateCounter = (currentTime) => {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const easeOut = 1 - Math.pow(1 - progress, 4);
                        const current = Math.floor(easeOut * end);

                        contadorElement.innerText = current.toLocaleString('en-US');

                        if (progress < 1) {
                            requestAnimationFrame(updateCounter);
                        } else {
                            contadorElement.innerText = end.toLocaleString('en-US');
                        }
                    };

                    requestAnimationFrame(updateCounter);
                    obs.unobserve(statsCard);
                }
            });
        }, { threshold: 0.3 });

        observer.observe(statsCard);
    }

    // 4. Animación reversible estable al subir y bajar sin rebote en el borde
    const revealElements = document.querySelectorAll('.reveal-sheet');

    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                } else if (entry.boundingClientRect.top > window.innerHeight) {
                    // Solo se reinicia cuando subes y la sección ya quedó 100% fuera por abajo
                    entry.target.classList.remove('is-visible');
                }
            });
        }, {
            threshold: 0.06
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('is-visible'));
    }
});