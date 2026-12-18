const formLogin = document.getElementById("formLogin");
const mensajeEl = document.getElementById("mensajeLogin");
const btnLogin = document.getElementById("btnLogin");

if (formLogin) {
    formLogin.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        btnLogin.disabled = true;
        btnLogin.textContent = "Verificando...";
        mensajeEl.textContent = "";

        try {
            const res = await fetch("/api/usuarios/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (data.ok) {
                mensajeEl.style.color = "green";
                mensajeEl.textContent = data.mensaje;
                // Redirige al inicio o a tu panel cuando lo tengas listo
                setTimeout(() => {
                    window.location.href = "/index.html";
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