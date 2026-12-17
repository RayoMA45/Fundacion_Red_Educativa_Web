/* =========================================================
   TARJETAS: PROGRAMAS DE SEGURIDAD PÚBLICA
   ========================================================= */
.seguridad-section {
    padding: 4.5rem 1.5rem 5rem;
    background: linear-gradient(180deg, #FDFBF7 0%, #FEF5E8 100%);
    width: 100%;
    overflow-x: hidden;
}

.seguridad-container {
    max-width: 1200px;
    width: 100%;
    margin: 0 auto;
}

.seguridad-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.75rem;
    align-items: stretch;
}

/* Tarjeta principal */
.seguridad-card {
    background: #ffffff;
    border-radius: 26px;
    overflow: hidden;
    border: 1px solid var(--color-border, #EDEFF2);
    box-shadow: 0 16px 36px rgba(90, 12, 40, 0.08);
    display: flex;
    flex-direction: column;
    transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
    min-width: 0;
}

.seguridad-card:hover {
    transform: translateY(-6px);
    border-color: rgba(212, 175, 55, 0.65);
    box-shadow: 0 24px 46px rgba(90, 12, 40, 0.14);
}

/* Encabezado Guinda con marca de agua de escudo */
.seguridad-card-header {
    background: linear-gradient(145deg, var(--color-primary, #5A0C28) 0%, #8C1D40 100%);
    color: #ffffff;
    padding: 2rem 1.5rem 1.85rem;
    text-align: center;
    position: relative;
    overflow: hidden;
    min-height: 138px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border-bottom: 4px solid var(--color-gold, #D4AF37);
}

.seguridad-card-header::after {
    content: '\f3ed'; /* Escudo Font Awesome 6 (fa-shield-alt) */
    font-family: 'Font Awesome 6 Free';
    font-weight: 900;
    position: absolute;
    right: -12px;
    bottom: -22px;
    font-size: 6.5rem;
    line-height: 1;
    color: rgba(255, 255, 255, 0.07);
    pointer-events: none;
    transform: rotate(-10deg);
}

.seguridad-level-badge {
    display: inline-block;
    background: rgba(212, 175, 55, 0.2);
    border: 1px solid rgba(212, 175, 55, 0.5);
    color: var(--color-gold, #D4AF37);
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 0.25rem 0.75rem;
    border-radius: 50px;
    margin-bottom: 0.6rem;
    position: relative;
    z-index: 1;
}

.seguridad-card-header h3 {
    font-size: 1.38rem;
    font-weight: 800;
    color: #ffffff;
    line-height: 1.25;
    margin: 0;
    position: relative;
    z-index: 1;
}

/* Cuerpo de la tarjeta */
.seguridad-card-body {
    padding: 1.75rem 1.5rem 1.85rem;
    display: flex;
    flex-direction: column;
    flex: 1;
}

.seguridad-meta {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    margin-bottom: 1.4rem;
}

.seguridad-duracion-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    background: linear-gradient(90deg, var(--color-gold, #D4AF37) 0%, #E0BE52 100%);
    color: #2B1E02;
    font-size: 0.88rem;
    font-weight: 800;
    padding: 0.5rem 1rem;
    border-radius: 50px;
    box-shadow: 0 4px 12px rgba(212, 175, 55, 0.25);
}

.seguridad-rvoe {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.84rem;
    font-weight: 600;
    color: #6B7280;
    padding-left: 0.25rem;
}

.seguridad-rvoe i {
    color: var(--color-primary, #5A0C28);
    font-size: 0.82rem;
}

/* Subtítulo y lista de requisitos */
.seguridad-subtitle {
    font-size: 1.05rem;
    font-weight: 800;
    color: var(--color-primary, #5A0C28);
    margin: 0 0 0.9rem;
    padding-bottom: 0.45rem;
    border-bottom: 1px solid rgba(212, 175, 55, 0.35);
}

.seguridad-list {
    list-style: none;
    margin: 0 0 1.75rem;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.72rem;
    flex: 1;
}

.seguridad-list li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 0.92rem;
    line-height: 1.45;
    color: #374151;
}

.seguridad-list li i {
    color: var(--color-gold-dark, #B38F2A);
    font-size: 0.98rem;
    margin-top: 2px;
    flex-shrink: 0;
}

/* Botón inferior alineado siempre al mismo nivel */
.seguridad-card-footer {
    margin-top: auto;
}

.btn-inscribirme {
    width: 100%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    background: linear-gradient(135deg, var(--color-gold, #D4AF37) 0%, #C59B27 100%);
    color: #1F1602;
    border: none;
    border-radius: 50px;
    padding: 0.88rem 1.5rem;
    font-family: inherit;
    font-size: 0.98rem;
    font-weight: 800;
    cursor: pointer;
    box-shadow: 0 8px 20px rgba(212, 175, 55, 0.32);
    transition: transform 0.22s ease, box-shadow 0.22s ease, filter 0.22s ease;
}

.btn-inscribirme:hover {
    transform: translateY(-2px);
    filter: brightness(1.04);
    box-shadow: 0 12px 26px rgba(212, 175, 55, 0.45);
}

/* =========================================================
   RESPONSIVO TABLET Y MÓVIL
   ========================================================= */
@media (max-width: 992px) {
    .seguridad-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}

@media (max-width: 680px) {
    .seguridad-section {
        padding: 3rem 1.15rem 3.5rem;
    }

    .seguridad-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 1.5rem;
    }

    .seguridad-card-header {
        min-height: 118px;
        padding: 1.65rem 1.25rem;
    }

    .seguridad-card-header h3 {
        font-size: 1.25rem;
    }

    .seguridad-card-body {
        padding: 1.45rem 1.25rem 1.6rem;
    }
}