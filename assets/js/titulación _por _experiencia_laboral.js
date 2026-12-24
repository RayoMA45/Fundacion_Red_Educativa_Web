document.addEventListener('DOMContentLoaded', () => {
    // 1. Duplicar las tarjetas del carrusel automáticamente para crear un loop infinito sin cortes
    const track = document.getElementById('areasTrack');
    if (track) {
        track.innerHTML += track.innerHTML;
    }

    // 2. Animación suave de aparición por secciones (.reveal-sheet)
    const revealElements = document.querySelectorAll('.reveal-sheet');
    if (revealElements.length > 0 && 'IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, { threshold: 0.08 });

        revealElements.forEach(el => observer.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('is-visible'));
    }
});