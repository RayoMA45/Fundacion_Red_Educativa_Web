const formLogin = document.getElementById("formLogin");
const mensajeEl = document.getElementById("mensajeLogin");
const btnLogin = document.getElementById("btnLogin");

if (formLogin) {
    formLogin.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        // Validación rápida antes de enviar
        if (!email || !password) {
            mensajeEl.style.color = "crimson";
            mensajeEl.textContent = "Por favor, ingresa tu correo y contraseña.";
            return;
        }

        btnLogin.disabled = true;
        btnLogin.textContent = "Verificando...";
        mensajeEl.textContent = "";

        try {
            const res = await fetch("/api/usuarios/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include", // Permite guardar la cookie de sesión
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (res.ok && data.ok) {
                mensajeEl.style.color = "green";
                mensajeEl.textContent = data.mensaje || "Inicio de sesión exitoso.";

                // Opcional: guardar datos no sensibles (ej. nombre) para mostrar en el panel
                if (data.usuario) {
                    localStorage.setItem("usuario", JSON.stringify(data.usuario));
                }

                setTimeout(() => {
                    // Usa replace() para que no pueda volver al login con el botón "Atrás"
                    window.location.replace("/pages/admin/panel.php"); // o panel.html
                }, 800);
            } else {
                mensajeEl.style.color = "crimson";
                mensajeEl.textContent = data.mensaje || "Correo o contraseña incorrectos.";
            }
        } catch (error) {
            mensajeEl.style.color = "crimson";
            mensajeEl.textContent = "Error al conectar con el servidor.";
            console.error(error);
        } finally {
            btnLogin.disabled = false;
            btnLogin.textContent = "Iniciar Sesión";
        }
    });
}

function togglePassword() {
    const input = document.getElementById("password");
    const icon = document.getElementById("eyeIcon");
    const isPass = input.type === "password";
    input.type = isPass ? "text" : "password";
    icon.classList.toggle("fa-eye", !isPass);
    icon.classList.toggle("fa-eye-slash", isPass);
}