document.addEventListener('DOMContentLoaded', () => {
    const selectMotivo = document.getElementById('motivo');

    const grupoPrograma = document.getElementById('grupo-programa');
    const selectPrograma = document.getElementById('programa');

    const grupoSeguridad = document.getElementById('grupo-seguridad');
    const selectSeguridad = document.getElementById('seguridad');

    if (selectMotivo) {
        selectMotivo.addEventListener('change', () => {
            const motivo = selectMotivo.value;

            // Primero ocultamos ambos, quitamos required y limpiamos su valor
            grupoPrograma.style.display = 'none';
            selectPrograma.removeAttribute('required');
            selectPrograma.value = '';

            grupoSeguridad.style.display = 'none';
            selectSeguridad.removeAttribute('required');
            selectSeguridad.value = '';

            // Mostramos solo el que corresponda según el motivo elegido
            if (motivo === 'Información Programas Académicos') {
                grupoPrograma.style.display = 'block';
                selectPrograma.setAttribute('required', 'required');
            } else if (motivo === 'Información Seguridad') {
                grupoSeguridad.style.display = 'block';
                selectSeguridad.setAttribute('required', 'required');
            }
        });
    }
});

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");

    const motivoSelect = document.getElementById("motivo");
    const grupoPrograma = document.getElementById("grupo-programa");
    const programaSelect = document.getElementById("programa");

    const grupoSeguridad = document.getElementById("grupo-seguridad");
    const seguridadSelect = document.getElementById("seguridad");

    const mensajeGroup = document.getElementById("mensajeGroup");
    const mensajeInput = document.getElementById("mensaje");

    if (!form) return;

    // Mostrar u ocultar selects secundarios según el motivo elegido
    motivoSelect.addEventListener("change", () => {
        const valor = motivoSelect.value;

        // Resetear visibilidad y requeridos
        grupoPrograma.style.display = "none";
        programaSelect.required = false;
        programaSelect.value = "";

        grupoSeguridad.style.display = "none";
        seguridadSelect.required = false;
        seguridadSelect.value = "";

        if (mensajeGroup) {
            mensajeGroup.style.display = "none";
            if (mensajeInput) mensajeInput.required = false;
        }

        if (valor === "Información Programas Académicos") {
            grupoPrograma.style.display = "block";
            programaSelect.required = true;
        } else if (valor === "Información Seguridad") {
            grupoSeguridad.style.display = "block";
            seguridadSelect.required = true;
        }
    });

    // Enviar el formulario al endpoint
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const correo = document.getElementById("email").value.trim();
        const telefono = document.getElementById("telefono").value.trim();
        const comentario = document.getElementById("comentario").value.trim();

        // Armar el motivo completo incluyendo el sub-programa si aplica
        let motivo = motivoSelect.value.trim();
        if (motivo === "Información Programas Académicos" && programaSelect.value) {
            motivo += " - " + programaSelect.value.trim();
        } else if (motivo === "Información Seguridad" && seguridadSelect.value) {
            motivo += " - " + seguridadSelect.value.trim();
        }

        const textoOriginalBtn = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';

        try {
            const res = await fetch("/api/contacto/crear", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    nombre,
                    correo,
                    telefono,
                    motivo,
                    comentario
                })
            });

            const data = await res.json();

            if (data.ok) {
                alert(data.mensaje || "¡Tu mensaje fue enviado correctamente!");
                form.reset();
                grupoPrograma.style.display = "none";
                grupoSeguridad.style.display = "none";
            } else {
                alert(data.mensaje || "Ocurrió un error al enviar el mensaje.");
            }
        } catch (error) {
            console.error("Error al enviar contacto:", error);
            alert("No se pudo conectar con el servidor. Intenta de nuevo.");
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = textoOriginalBtn;
        }
    });
});