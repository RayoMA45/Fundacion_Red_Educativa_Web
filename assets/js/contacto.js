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

// Variable para evitar que dos toasts rápidos se corten antes de tiempo
let toastTimeout;

function mostrarToast(mensaje, tipo = "exito") {
    const toast = document.getElementById("toast-notificacion");
    const toastIcono = document.getElementById("toast-icono");
    const toastMensaje = document.getElementById("toast-mensaje");

    if (!toast) return;

    toastMensaje.textContent = mensaje;
    toast.className = `toast-notificacion ${tipo} mostrar`;

    toastIcono.className = tipo === "exito"
        ? "fas fa-check-circle"
        : "fas fa-exclamation-circle";

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove("mostrar");
    }, 4000); // Se oculta solo a los 4 segundos
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const submitBtn = document.getElementById("submitBtn");

    const nombreInput = document.getElementById("nombre");
    const correoInput = document.getElementById("email");
    const telefonoInput = document.getElementById("telefono");
    const comentarioInput = document.getElementById("comentario");
    const contadorComentario = document.getElementById("comentario-contador");

    const motivoSelect = document.getElementById("motivo");
    const grupoPrograma = document.getElementById("grupo-programa");
    const programaSelect = document.getElementById("programa");

    const grupoSeguridad = document.getElementById("grupo-seguridad");
    const seguridadSelect = document.getElementById("seguridad");

    const mensajeGroup = document.getElementById("mensajeGroup");
    const mensajeInput = document.getElementById("mensaje");

    if (!form) return;

    // ---------------------------------------------------------
    // 1. VALIDACIONES EN TIEMPO REAL (Mientras el usuario escribe)
    // ---------------------------------------------------------

    // Teléfono: solo números
    if (telefonoInput) {
        telefonoInput.addEventListener("input", (e) => {
            e.target.value = e.target.value.replace(/[^0-9]/g, "");
        });
    }

    // Nombre: solo letras, acentos, ñ y espacios
    if (nombreInput) {
        nombreInput.addEventListener("input", (e) => {
            e.target.value = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, "");
        });
    }

    // Comentario: quitar < y > y actualizar contador
    if (comentarioInput) {
        comentarioInput.addEventListener("input", (e) => {
            e.target.value = e.target.value.replace(/[<>]/g, "");
            if (contadorComentario) {
                contadorComentario.textContent = `${e.target.value.length} / 300 caracteres`;
            }
        });
    }

    // ---------------------------------------------------------
    // 2. SELECTS DEPENDIENTES
    // ---------------------------------------------------------
    motivoSelect.addEventListener("change", () => {
        const valor = motivoSelect.value;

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

    // ---------------------------------------------------------
    // 3. VALIDACIÓN Y ENVÍO AL SERVIDOR
    // ---------------------------------------------------------
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nombre = nombreInput.value.trim();
        const correo = correoInput.value.trim();
        const telefono = telefonoInput.value.trim();
        const comentario = comentarioInput.value.trim();
        const motivoBase = motivoSelect.value.trim();

        // Validaciones previas al fetch
        if (nombre.length < 3) {
            mostrarToast("Por favor, ingresa tu nombre completo.", "error");
            nombreInput.focus();
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correo)) {
            mostrarToast("Por favor, ingresa un correo electrónico válido.", "error");
            correoInput.focus();
            return;
        }

        if (!/^[0-9]{10}$/.test(telefono)) {
            mostrarToast("El teléfono debe contener exactamente 10 dígitos numéricos.", "error");
            telefonoInput.focus();
            return;
        }

        if (comentario.length > 300) {
            mostrarToast("El comentario debe tener 300 caracteres máximo.", "error");
            comentarioInput.focus();
            return;
        }

        if (!motivoBase) {
            mostrarToast("Por favor, selecciona el motivo de tu mensaje.", "error");
            motivoSelect.focus();
            return;
        }

        // Armar motivo y validar sub-select si aplica
        let motivo = motivoBase;
        if (motivoBase === "Información Programas Académicos") {
            if (!programaSelect.value) {
                mostrarToast("Por favor, selecciona un programa académico.", "error");
                programaSelect.focus();
                return;
            }
            motivo += " - " + programaSelect.value.trim();
        } else if (motivoBase === "Información Seguridad") {
            if (!seguridadSelect.value) {
                mostrarToast("Por favor, selecciona un programa de seguridad pública.", "error");
                seguridadSelect.focus();
                return;
            }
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

            if (res.ok && data.ok) {
                mostrarToast(data.mensaje || "¡Tu mensaje fue enviado correctamente!", "exito");
                form.reset();
                grupoPrograma.style.display = "none";
                programaSelect.required = false;
                grupoSeguridad.style.display = "none";
                seguridadSelect.required = false;
                if (contadorComentario) {
                    contadorComentario.textContent = "0 / 300 caracteres";
                }
            } else {
               mostrarToast(data.mensaje || "Ocurrió un error al enviar el mensaje.", "error");
            }
        } catch (error) {
            console.error("Error al enviar contacto:", error);
            mostrarToast("No se pudo conectar con el servidor. Intenta de nuevo.", "error");
        } finally {
            submitBtn.disabled = false;
            submitBtn.innerHTML = textoOriginalBtn;
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const inputTelefono = document.getElementById('telefono');

    if (inputTelefono) {
        inputTelefono.addEventListener('input', (e) => {
            // Elimina cualquier carácter que no sea un número (0-9)
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const inputComentario = document.getElementById('comentario');
    const contadorComentario = document.getElementById('comentario-contador');

    if (inputComentario) {
        inputComentario.addEventListener('input', (e) => {
            // Bloquea caracteres de etiquetas HTML (< y >)
            e.target.value = e.target.value.replace(/[<>]/g, '');

            // Actualiza el contador
            if (contadorComentario) {
                contadorComentario.textContent = `${e.target.value.length} / 300 caracteres`;
            }
        });
    }
});