document.addEventListener('DOMContentLoaded', () => {
    // ---------------------------------------------------------
    // 1. NOTICIAS DINÁMICAS Y MODAL DE LECTURA
    // ---------------------------------------------------------
    let noticiasHome = [];
    const container = document.getElementById('noticiasGridHome');
    const modalNoticia = document.getElementById('noticiaModal');
    const modalNoticiaContent = document.getElementById('modalNoticiaContent');
    const closeNoticiaBtn = document.getElementById('closeNoticiaModalBtn');

    function formatDate(dateString) {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('es-MX', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        } catch (e) {
            return dateString;
        }
    }

    function escapeHtml(str) {
        if (!str) return '';
        return String(str).replace(/[&<>]/g, (m) => {
            if (m === '&') return '&amp;';
            if (m === '<') return '&lt;';
            if (m === '>') return '&gt;';
            return m;
        });
    }

    function abrirModalNoticia(noticia) {
        if (!modalNoticia || !modalNoticiaContent) return;
        const fechaFormateada = formatDate(noticia.date);
        modalNoticiaContent.innerHTML = `
            <h2>${escapeHtml(noticia.title)}</h2>
            <div class="fecha-modal"><i class="far fa-calendar-alt"></i> ${fechaFormateada}</div>
            <div class="contenido-modal">${noticia.content}</div>
        `;
        modalNoticia.classList.add('active');
    }

    function cerrarModalNoticia() {
        if (modalNoticia) modalNoticia.classList.remove('active');
    }

    if (closeNoticiaBtn) {
        closeNoticiaBtn.addEventListener('click', cerrarModalNoticia);
    }

    if (modalNoticia) {
        modalNoticia.addEventListener('click', (e) => {
            if (e.target === modalNoticia) cerrarModalNoticia();
        });
    }

    function renderNoticiasHome() {
        if (!container) return;
        if (noticiasHome.length === 0) {
            container.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:2rem;">No hay noticias disponibles</div>';
            return;
        }

        container.innerHTML = noticiasHome.map(noticia => `
            <div class="noticia-card" data-id="${escapeHtml(noticia.id)}">
                <div class="noticia-image" style="background-image: url('${escapeHtml(noticia.imageUrl)}');"></div>
                <div class="noticia-content">
                    <h3>${escapeHtml(noticia.title)}</h3>
                    <p style="font-size:0.85rem; color:#8c1d40; margin-bottom:0.5rem;">
                        <i class="far fa-calendar-alt"></i> ${formatDate(noticia.date)}
                    </p>
                    <p class="noticia-description" style="color:#4B5563;">${escapeHtml(noticia.excerpt)}</p>
                    <a href="#" class="noticia-link" data-id="${escapeHtml(noticia.id)}">Leer más <i class="fas fa-arrow-right"></i></a>
                </div>
            </div>
        `).join('');

        container.querySelectorAll('.noticia-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const noticia = noticiasHome.find(n => String(n.id) === link.getAttribute('data-id'));
                if (noticia) abrirModalNoticia(noticia);
            });
        });

        container.querySelectorAll('.noticia-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('a')) return;
                const noticia = noticiasHome.find(n => String(n.id) === card.getAttribute('data-id'));
                if (noticia) abrirModalNoticia(noticia);
            });
        });
    }

    async function loadNewsHome() {
        if (!container) return;

        let datosNoticieros = null;

        for (const key of ['noticias', 'noticiasEducativas', 'noticiasData']) {
            const stored = localStorage.getItem(key);
            if (stored) {
                try {
                    datosNoticieros = JSON.parse(stored);
                    break;
                } catch (error) {
                    console.warn(`No se pudieron leer las noticias guardadas en ${key}.`, error);
                }
            }
        }

        if (datosNoticieros) {
            noticiasHome = Array.isArray(datosNoticieros)
                ? datosNoticieros
                : (Array.isArray(datosNoticieros.noticias) ? datosNoticieros.noticias : []);
            renderNoticiasHome();
            return;
        }

        try {
            const response = await fetch('assets/data/noticias.json');
            if (!response.ok) throw new Error(`HTTP ${response.status}`);

            const data = await response.json();
            noticiasHome = Array.isArray(data)
                ? data
                : (Array.isArray(data.noticias) ? data.noticias : []);
        } catch (error) {
            console.warn('No se pudo cargar el archivo de noticias.', error);
            noticiasHome = [];
        }

        renderNoticiasHome();
    }

    loadNewsHome();
});

// ---------------------------------------------------------
// INTRO DE PORTADA (UNA VEZ POR VISITA)
// ---------------------------------------------------------
(function () {
    var intro = document.querySelector('.frem-intro');
    var portada = document.querySelector('.frem-portada');
    if (!intro || !portada) return;

    var vista = false;
    try {
        var tipo = (performance.getEntriesByType('navigation')[0] || {}).type;
        vista = sessionStorage.getItem('frem-intro') === '1' && tipo !== 'reload';
        sessionStorage.setItem('frem-intro', '1');
    } catch (e) {}

    if (vista || location.hash || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        intro.remove();
        return;
    }

    document.body.appendChild(intro);
    intro.classList.add('es-activa', 'es-espera');
    portada.classList.add('con-intro', 'es-espera');

    var empezada = false, terminada = false;
    function empezar() {
        if (empezada) return;
        empezada = true;
        intro.classList.remove('es-espera');
        portada.classList.remove('es-espera');
    }
    function terminar() {
        if (terminada) return;
        terminada = true;
        empezar();
        intro.remove();
        ['wheel', 'touchmove', 'keydown'].forEach(function (t) { window.removeEventListener(t, saltar); });
        portada.dispatchEvent(new Event('frem-intro-fin'));
    }
    function saltar() { portada.classList.remove('con-intro'); terminar(); }

    var fotos = Array.prototype.map.call(intro.querySelectorAll('img'), function (f) {
        return f.decode ? f.decode().catch(function () {}) : null;
    });
    Promise.all(fotos).then(empezar);
    setTimeout(empezar, 1500);
    intro.addEventListener('animationend', function (e) { if (e.target === intro) terminar(); });
    intro.addEventListener('click', saltar);
    ['wheel', 'touchmove', 'keydown'].forEach(function (t) { window.addEventListener(t, saltar, { passive: true }); });
})();

// ---------------------------------------------------------
// CARRUSEL ÚNICO DE PORTADA (.frem-portada)
// ---------------------------------------------------------
(function () {
    var SEGUNDOS = 6;
    var portada = document.querySelector('.frem-portada');
    if (!portada) return;

    var fotos = portada.querySelectorAll('.frem-portada__foto');
    var controles = portada.querySelector('.frem-portada__controles');
    if (fotos.length < 2 || !controles) return;

    controles.innerHTML = '';

    var actual = 0;
    var reloj = null;
    var puntos = [];
    var movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
    var enPausa = movimientoReducido.matches;

    function mostrar(n) {
        actual = (n + fotos.length) % fotos.length;
        fotos.forEach(function (foto, i) {
            foto.classList.toggle('es-activa', i === actual);
            puntos[i].setAttribute('aria-current', i === actual ? 'true' : 'false');
        });
    }

    function programar() {
        clearInterval(reloj);
        if (!enPausa) {
            reloj = setInterval(function () { mostrar(actual + 1); }, SEGUNDOS * 1000);
        }
    }

    fotos.forEach(function (foto, i) {
        var punto = document.createElement('button');
        punto.type = 'button';
        punto.className = 'frem-portada__punto';
        punto.setAttribute('aria-label', 'Mostrar foto ' + (i + 1) + ' de ' + fotos.length);
        punto.appendChild(document.createElement('span'));
        punto.addEventListener('click', function () {
            enPausa = true;
            mostrar(i);
            programar();
        });
        controles.appendChild(punto);
        puntos.push(punto);
    });

    movimientoReducido.addEventListener('change', function (e) {
        if (e.matches) {
            enPausa = true;
            programar();
        }
    });

    controles.hidden = false;
    mostrar(0);

    if (portada.classList.contains('con-intro')) {
        portada.addEventListener('frem-intro-fin', programar, { once: true });
    } else {
        programar();
    }
})();

// ---------------------------------------------------------
// OFERTA EDUCATIVA (.frem-oferta)
// ---------------------------------------------------------
(function () {
    var seccion = document.querySelector('.frem-oferta');
    if (!seccion) return;
    var franjas = seccion.querySelectorAll('.frem-oferta__franja');
    var enFila = window.matchMedia('(min-width: 901px)');
    var tactil = false;

    function abrir(elegida) {
        franjas.forEach(function (f) { f.classList.toggle('es-abierta', f === elegida); });
    }

    franjas.forEach(function (f) {
        f.addEventListener('pointerenter', function (e) {
            if (e.pointerType === 'mouse') abrir(f);
        });
        f.addEventListener('pointerdown', function (e) { tactil = e.pointerType !== 'mouse'; });
        f.addEventListener('focus', function () {
            if (f.matches(':focus-visible')) abrir(f);
        });
        f.addEventListener('click', function (e) {
            if (tactil && enFila.matches && !f.classList.contains('es-abierta')) {
                e.preventDefault();
                abrir(f);
            }
            tactil = false;
        });
    });

    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        seccion.classList.add('es-espera');
        var observador = new IntersectionObserver(function (entradas) {
            if (entradas.some(function (x) { return x.isIntersecting; })) {
                seccion.classList.remove('es-espera');
                seccion.classList.add('es-visible');
                observador.disconnect();
            }
        }, { threshold: 0.15 });
        observador.observe(seccion);
    }
})();

// ---------------------------------------------------------
// BECAS (.frem-becas)
// ---------------------------------------------------------
(function () {
    var seccion = document.querySelector('.frem-becas');
    if (!seccion || !('IntersectionObserver' in window)) return;
    seccion.classList.add('es-pausa');
    new IntersectionObserver(function (entradas) {
        seccion.classList.toggle('es-pausa', !entradas[entradas.length - 1].isIntersecting);
    }, { threshold: 0.25 }).observe(seccion);
})();

// ---------------------------------------------------------
// VENTAJAS (.frem-inst)
// ---------------------------------------------------------
(function () {
    var seccion = document.querySelector('.frem-inst');
    if (!seccion) return;
    var temas = seccion.querySelectorAll('.frem-inst__tema');

    temas.forEach(function (tema, n) {
        tema.querySelector('.frem-inst__abrir').addEventListener('click', function () {
            temas.forEach(function (t) {
                t.classList.toggle('es-activo', t === tema);
                t.querySelector('.frem-inst__abrir').setAttribute('aria-expanded', t === tema ? 'true' : 'false');
            });
            seccion.classList.remove('es-inicio');
            seccion.style.setProperty('--activo', n);
        });
    });

    if (!('IntersectionObserver' in window)) return;
    seccion.classList.add('es-pausa');
    new IntersectionObserver(function (entradas) {
        seccion.classList.toggle('es-pausa', !entradas[entradas.length - 1].isIntersecting);
    }, { threshold: 0.3 }).observe(seccion);
})();

// ---------------------------------------------------------
// CONVENIOS / MAPA (.frem-convenios)
// ---------------------------------------------------------
(function () {
    var seccion = document.querySelector('.frem-convenios');
    if (!seccion) return;
    var SEGUNDOS = 3;
    var tarjetas = seccion.querySelectorAll('.frem-convenios__tarjeta');
    var partes = seccion.querySelectorAll('[data-estado]');
    var nombre = seccion.querySelector('.frem-convenios__detalle-estado');
    var institucion = seccion.querySelector('.frem-convenios__detalle-institucion');
    var quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
    var actual = 0, reloj = null, enPantalla = true, encima = false, elegido = false;

    function mostrar(n) {
        actual = n;
        partes.forEach(function (p) { p.classList.toggle('es-activo', Number(p.getAttribute('data-estado')) === n); });
        tarjetas.forEach(function (t, i) { t.setAttribute('aria-pressed', i === n ? 'true' : 'false'); });
        nombre.textContent = tarjetas[n].querySelector('.frem-convenios__nombre').textContent;
        institucion.textContent = Array.prototype.map.call(
            tarjetas[n].querySelectorAll('.frem-convenios__institucion'), function (i) { return i.textContent; }).join('\n');
    }

    function avanzar() {
        clearInterval(reloj);
        if (!enPantalla || encima || elegido || quieto.matches) return;
        reloj = setInterval(function () { mostrar((actual + 1) % tarjetas.length); }, SEGUNDOS * 1000);
    }

    tarjetas.forEach(function (t, n) {
        t.addEventListener('pointerenter', function (e) {
            if (e.pointerType === 'mouse') { encima = true; avanzar(); mostrar(n); }
        });
        t.addEventListener('pointerleave', function (e) {
            if (e.pointerType === 'mouse') { encima = false; avanzar(); }
        });
        t.addEventListener('click', function () { elegido = true; avanzar(); mostrar(n); });
    });

    mostrar(0);
    if ('IntersectionObserver' in window) {
        enPantalla = false;
        seccion.classList.add('es-pausa');
        new IntersectionObserver(function (entradas) {
            enPantalla = entradas[entradas.length - 1].isIntersecting;
            seccion.classList.toggle('es-pausa', !enPantalla);
            avanzar();
        }, { threshold: 0.2 }).observe(seccion);
    } else {
        avanzar();
    }
})();