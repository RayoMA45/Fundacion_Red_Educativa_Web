/* =========================================================
   SCRIPT GLOBAL - FUNDACIÓN RED EDUCATIVA MÉXICO
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. CARGAR HEADER REUTILIZABLE E INICIALIZAR MENÚS
    // ---------------------------------------------------------
    function initHeaderMenus() {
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
            if (window.innerWidth > 992 && mobilePanel) {
                mobilePanel.style.display = 'none';
            }
            if (submenu) {
                submenu.style.display = 'none';
            }
        });
    }

    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        const basePath = window.location.pathname.includes('/pages/') ? '../' : './';
        fetch(`${basePath}includes/header.html`)
            .then(res => res.text())
            .then(html => {
                headerContainer.innerHTML = html.replaceAll('{{BASE}}', basePath);
                initHeaderMenus(); // Activa los botones una vez insertado el HTML
            })
            .catch(err => console.error('Error al cargar el header:', err));
    } else {
        // Por si alguna vista aún tiene el <header> puesto a mano
        initHeaderMenus();
    }

    const footerContainer = document.getElementById('footer-container');
    if (footerContainer) {
        const basePath = window.location.pathname.includes('/pages/') ? '../' : './';
        fetch(`${basePath}includes/footer.html`)
            .then(res => res.text())
            .then(html => {
                footerContainer.innerHTML = html.replaceAll('{{BASE}}', basePath);
            })
            .catch(err => console.error('Error al cargar el footer:', err));
    }

    // ---------------------------------------------------------
    // 2. INICIALIZAR EMAILJS
    // ---------------------------------------------------------
    (function waitEmailJS() {
        if (window.emailjs && typeof emailjs.init === 'function') {
            emailjs.init('xjI2zDGw3vel7G6SU');
        } else {
            setTimeout(waitEmailJS, 50);
        }
    })();

    // ---------------------------------------------------------
    // 3. NOTIFICACIONES TOAST
    // ---------------------------------------------------------
    const toast = document.getElementById('notificationToast');
    const toastIcon = document.getElementById('toastIcon');
    const toastMessage = document.getElementById('toastMessage');

    window.showToast = function (message, isError = false) {
        if (!toast || !toastIcon || !toastMessage) return;

        toast.classList.remove('success', 'error');
        if (isError) {
            toast.classList.add('error');
            toastIcon.className = 'fas fa-exclamation-triangle';
        } else {
            toast.classList.add('success');
            toastIcon.className = 'fas fa-check-circle';
        }
        toastMessage.innerText = message;
        toast.classList.add('active');
        setTimeout(() => toast.classList.remove('active'), 4000);
    };

    // ---------------------------------------------------------
    // 4. MODAL DE SOLICITUD DE BECA
    // ---------------------------------------------------------
    const modalBeca = document.getElementById('becaModal');
    const openBtn = document.getElementById('openModalBtn');
    const closeBtn = document.getElementById('closeModalBtn');
    const becaForm = document.getElementById('becaForm');

    if (modalBeca && openBtn) {
        openBtn.addEventListener('click', () => modalBeca.classList.add('active'));
    }

    if (modalBeca && closeBtn) {
        closeBtn.addEventListener('click', () => modalBeca.classList.remove('active'));
    }

    window.addEventListener('click', (e) => {
        if (modalBeca && e.target === modalBeca) {
            modalBeca.classList.remove('active');
        }
    });

    if (becaForm && modalBeca) {
        becaForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(becaForm);
            formData.append('_captcha', 'false');
            formData.append('_confirmation', 'false');
            formData.append('_subject', 'Nueva solicitud de beca - Red Educativa México');

            try {
                if (window.emailjs) {
                    await emailjs.sendForm('service_yk7rrt2', 'template_contact', becaForm);
                    window.showToast('✅ ¡Solicitud enviada! Nos pondremos en contacto contigo pronto.', false);
                    becaForm.reset();
                    modalBeca.classList.remove('active');
                } else {
                    throw new Error('EmailJS no disponible');
                }
            } catch (err) {
                try {
                    const response = await fetch('https://formspree.io/f/xnjraqqd', {
                        method: 'POST',
                        body: formData,
                        headers: { 'Accept': 'application/json' }
                    });
                    if (response.ok) {
                        window.showToast('¡Formulario enviado correctamente! Nos pondremos en contacto pronto.', false);
                        becaForm.reset();
                        modalBeca.classList.remove('active');
                    } else {
                        throw new Error('Formspree falló');
                    }
                } catch (error) {
                    try {
                        const tempForm = document.createElement('form');
                        tempForm.action = 'https://formspree.io/f/xnjraqqd';
                        tempForm.method = 'POST';
                        tempForm.style.display = 'none';
                        for (const [key, value] of formData.entries()) {
                            const input = document.createElement('input');
                            input.type = 'hidden';
                            input.name = key;
                            input.value = value;
                            tempForm.appendChild(input);
                        }
                        document.body.appendChild(tempForm);
                        tempForm.submit();
                        window.showToast('EmailJS falló — Formspree no respondió, abriendo fallback en nueva pestaña.', false);
                        becaForm.reset();
                        modalBeca.classList.remove('active');
                    } catch (fallbackError) {
                        window.showToast('❌ Error de conexión. Revisa tu internet e inténtalo nuevamente.', true);
                    }
                }
            }
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const revealElements = document.querySelectorAll('.reveal-sheet');
    const esMovil = window.innerWidth <= 768;

    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                } else if (entry.boundingClientRect.top > window.innerHeight) {
                    // Solo se reinicia cuando subes y la tarjeta queda totalmente debajo de la pantalla
                    entry.target.classList.remove('is-visible');
                }
            });
        }, {
            threshold: 0.05
        });
        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('is-visible'));
    }
    const ofertaGrid = document.querySelector('.oferta-grid');
    if (ofertaGrid && 'IntersectionObserver' in window) {
        const ofertaCards = ofertaGrid.querySelectorAll('.stagger-drop');

        const ofertaObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    ofertaCards.forEach(card => card.classList.add('is-visible'));
                    observer.unobserve(ofertaGrid); // Solo se ejecuta una vez sin rebotes
                }
            });
        }, {
            threshold: 0.2
        });

        ofertaObserver.observe(ofertaGrid);
    }
});

// Animación de escala en tiempo real según el scroll (.scroll-scale y .scroll-scale-in)
const scaleEls = document.querySelectorAll('.scroll-scale, .scroll-scale-in');
if (scaleEls.length > 0) {
    const updateScrollScale = () => {
        const vh = window.innerHeight;

        scaleEls.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isScaleInOnly = el.classList.contains('scroll-scale-in');

            const progressIn = Math.min(Math.max((vh - rect.top) / (vh * 0.75), 0), 1);
            let factor = progressIn;

            if (!isScaleInOnly) {
                const progressOut = Math.min(Math.max(rect.bottom / (vh * 0.65), 0), 1);
                factor = Math.min(progressIn, progressOut);
            }
            const minScale = isScaleInOnly ? 0.88 : 0.84;
            const scale = minScale + (1 - minScale) * factor;

            el.style.transform = `scale(${scale.toFixed(3)})`;
            el.style.opacity = '1';
            el.style.transform = `scale(${scale.toFixed(3)})`;
            el.style.opacity = '1';
        });
    };

    window.addEventListener('scroll', () => requestAnimationFrame(updateScrollScale), { passive: true });
    window.addEventListener('resize', updateScrollScale, { passive: true });
    updateScrollScale();
}

// Animación en escalera global (.stagger-drop)
const staggerCards = document.querySelectorAll('.stagger-drop');
if (staggerCards.length > 0) {
    if ('IntersectionObserver' in window) {
        const staggerObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });

        staggerCards.forEach(card => staggerObserver.observe(card));
    } else {
        staggerCards.forEach(card => card.classList.add('is-visible'));
    }
}

// Scroll suave con duración personalizada para enlaces internos (#seccion)
document.querySelectorAll('a[href^="#"]').forEach(enlace => {
    enlace.addEventListener('click', (e) => {
        const idDestino = enlace.getAttribute('href');
        if (idDestino.length <= 1) return; // Ignora href="#"

        const seccion = document.querySelector(idDestino);
        if (!seccion) return;

        e.preventDefault();

        const offsetHeader = 90;
        const posicionInicio = window.pageYOffset;
        const posicionDestino = seccion.getBoundingClientRect().top + posicionInicio - offsetHeader;
        const distancia = posicionDestino - posicionInicio;
        const duracion = 1500;
        let inicio = null;

        const animarScroll = (tiempoActual) => {
            if (inicio === null) inicio = tiempoActual;
            const tiempoTranscurrido = tiempoActual - inicio;
            const progreso = Math.min(tiempoTranscurrido / duracion, 1);

            // Curva suave (easeOutCubic): arranca normal y frena despacio al llegar
            const curva = 1 - Math.pow(1 - progreso, 3);
            window.scrollTo(0, posicionInicio + distancia * curva);

            if (tiempoTranscurrido < duracion) {
                requestAnimationFrame(animarScroll);
            }
        };

        requestAnimationFrame(animarScroll);
    });
});