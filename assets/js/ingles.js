const datosModulos = {
    1: {
        duracion: "Duración: 4 semanas (Semanas 1 – 4)",
        titulo: "Módulo 1: Primeros Pasos y Presentación Personal",
        temas: [
            "Saludos formales e informales, alfabeto y deletreo básico.",
            "Números, fechas, nacionalidades e intercambio de datos personales.",
            "Uso fundamental del verbo to be y artículos esenciales."
        ],
        objetivo: "Presentarte con claridad, formular preguntas sencillas sobre identidad y comprender respuestas básicas."
    },
    2: {
        duracion: "Duración: 4 semanas (Semanas 5 – 8)",
        titulo: "Módulo 2: Entorno Familiar y Rutinas Diarias",
        temas: [
            "Vocabulario de familia, profesiones, objetos cotidianos y lugares.",
            "Expresión de horarios, días de la semana y actividades habituales.",
            "Estructuras afirmativas, negativas e interrogativas en presente simple."
        ],
        objetivo: "Describir tu rutina diaria, tu entorno cercano y responder preguntas sobre hábitos cotidianos."
    },
    3: {
        duracion: "Duración: 4 semanas (Semanas 9 – 12)",
        titulo: "Módulo 3: Ubicación, Compras y Servicios",
        temas: [
            "Indicaciones básicas para llegar a lugares en la ciudad.",
            "Vocabulario de alimentos, precios, cantidades y compras sencillas.",
            "Uso de preposiciones de lugar y expresiones de existencia (there is / there are)."
        ],
        objetivo: "Desenvolverte en situaciones prácticas como pedir información en la calle, tiendas o restaurantes."
    },
    4: {
        duracion: "Duración: 4 semanas (Semanas 13 – 16)",
        titulo: "Módulo 4: Habilidades, Gustos y Planes Cercanos",
        temas: [
            "Expresión de preferencias, pasatiempos, clima y estaciones del año.",
            "Uso de verbos modales básicos (can / can't) para habilidades y permisos.",
            "Introducción a planes inmediatos e invitaciones sencillas."
        ],
        objetivo: "Expresar lo que sabes hacer, tus intereses personales y coordinar actividades simples con otras personas."
    },
    5: {
        duracion: "Duración: 4 semanas (Semanas 17 – 20)",
        titulo: "Módulo 5: Consolidación y Certificación Nivel A1",
        temas: [
            "Comprensión de textos breves, avisos, correos y formularios básicos.",
            "Práctica guiada de conversación fluida en escenarios cotidianos.",
            "Simulacros integrales y evaluación final de certificación MCER A1."
        ],
        objetivo: "Integrar las 4 habilidades lingüísticas para acreditar oficialmente el nivel A1."
    }
};

function seleccionarModulo(numero) {
    const botones = document.querySelectorAll('.modulo-tab-btn');
    botones.forEach((btn, index) => {
        btn.classList.toggle('active', index + 1 === numero);
    });

    const info = datosModulos[numero];
    const panel = document.getElementById('moduloDetailPanel');
    const listaTemasHTML = info.temas
        .map(tema => `<li><i class="fas fa-check-circle"></i><span>${tema}</span></li>`)
        .join('');

    panel.innerHTML = `
                <div class="modulo-meta-row">
                    <span class="modulo-badge-duracion"><i class="far fa-clock"></i> ${info.duracion}</span>
                </div>
                <h3>${info.titulo}</h3>
                <ul class="modulo-topics-list">
                    ${listaTemasHTML}
                </ul>
                <div class="modulo-objetivo-box">
                    <strong>Objetivo comunicativo:</strong> ${info.objetivo}
                </div>
            `;
}

function actualizarChecklist(labelEl) {
    const checkbox = labelEl.querySelector('.doc-checkbox');
    labelEl.classList.toggle('checked', checkbox.checked);

    const total = document.querySelectorAll('.doc-checkbox').length;
    const marcados = document.querySelectorAll('.doc-checkbox:checked').length;
    const feedback = document.getElementById('docProgressFeedback');

    if (marcados === total) {
        feedback.innerHTML = `<i class="fas fa-check-circle" style="color:#15803D;"></i><span>¡Excelente! Tienes los ${total} documentos listos para tu inscripción.</span>`;
    } else {
        feedback.innerHTML = `<i class="fas fa-info-circle"></i><span>${marcados} de ${total} documentos marcados como listos.</span>`;
    }
}

function abrirModalInscripcion() {
    document.getElementById('modalFormWrapper').style.display = 'block';
    document.getElementById('modalSuccessWrapper').classList.remove('active');
    document.getElementById('modalInscripcion').classList.add('active');
}

function cerrarModalInscripcion() {
    document.getElementById('modalInscripcion').classList.remove('active');
}

function cerrarModalPorFondo(event) {
    if (event.target.id === 'modalInscripcion') {
        cerrarModalInscripcion();
    }
}

function enviarFormularioInscripcion(event) {
    event.preventDefault();
    document.getElementById('modalFormWrapper').style.display = 'none';
    document.getElementById('modalSuccessWrapper').classList.add('active');
}