<?php
session_start();

if (!isset($_SESSION['usuario_id'])) {
    header("Location: /index.html"); // o /pages/login.html
    exit();
}
?>

<!DOCTYPE html>
<html lang='es'>
<head>
   <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex, nofollow">
    <title>Panel Administrativo - Red Educativa México</title>
    <!-- Font Awesome 6 -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <!-- Google Fonts: Inter -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/assets/css/admin/panel.css">
</head>

<body>

    <div class="admin-layout">
        <!-- Overlay oscuro para móvil -->
        <div id="sidebarOverlay" class="sidebar-overlay" onclick="toggleSidebar()"></div>

        <!-- MENÚ LATERAL IZQUIERDO -->
        <aside id="sidebar" class="sidebar">
            <div class="sidebar-header">
                <div class="brand">
                    <div class="brand-icon">
                        <i class="fas fa-graduation-cap"></i>
                    </div>
                    <div class="brand-text">
                        <h1>Red Educativa</h1>
                        <span>Panel Admin</span>
                    </div>
                </div>
                <button class="btn-close-sidebar" onclick="toggleSidebar()" aria-label="Cerrar menú">
                    <i class="fas fa-times"></i>
                </button>
            </div>

            <nav class="sidebar-nav">
                <p class="nav-label">Gestión</p>

                <button onclick="cambiarVista('resumen', this)" class="nav-item active">
                    <i class="fas fa-home"></i>
                    <span>Resumen</span>
                </button>

                <button onclick="cambiarVista('noticias', this)" class="nav-item">
                    <i class="fas fa-newspaper"></i>
                    <span>Noticias</span>
                    <span id="badgeNoticias" class="nav-badge">3</span>
                </button>

                <button onclick="cambiarVista('nueva-noticia', this)" class="nav-item">
                    <i class="fas fa-plus-circle"></i>
                    <span>Publicar Noticia</span>
                </button>

                <p class="nav-label spaced">Sitio Web</p>

                <a href="../index.html" target="_blank" class="nav-item">
                    <i class="fas fa-external-link-alt"></i>
                    <span>Ver sitio público</span>
                </a>
            </nav>

            <div class="sidebar-footer">
                <div class="admin-profile">
                    <div class="admin-avatar">A</div>
                    <div class="admin-info">
                        <p id="nombreAdmin" class="admin-name">Administrador</p>
                        <p class="admin-email">admin@rededucativamexico.org</p>
                    </div>
                </div>
                <button onclick="cerrarSesion()" class="btn-logout">
                    <i class="fas fa-sign-out-alt"></i>
                    Cerrar Sesión
                </button>
            </div>
        </aside>

        <!-- CONTENIDO PRINCIPAL -->
        <div class="main-wrapper">
            <header class="topbar">
                <div class="topbar-left">
                    <button class="btn-menu-mobile" onclick="toggleSidebar()" aria-label="Abrir menú">
                        <i class="fas fa-bars"></i>
                    </button>
                    <h2 id="tituloPagina">Resumen General</h2>
                </div>
                <div class="topbar-right">
                    <span class="status-pill">
                        <span class="status-dot"></span>
                        Sesión activa
                    </span>
                    <button onclick="cambiarVista('nueva-noticia', document.querySelectorAll('.nav-item')[2])" class="btn-primary">
                        <i class="fas fa-plus"></i>
                        <span class="btn-text-desktop">Nueva Noticia</span>
                    </button>
                </div>
            </header>

            <main class="content">
                <!-- VISTA 1: RESUMEN -->
                <section id="vista-resumen" class="vista">
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-icon vino"><i class="fas fa-newspaper"></i></div>
                            <div>
                                <p class="stat-label">Noticias Publicadas</p>
                                <p id="statTotal" class="stat-value">3</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon gold"><i class="fas fa-eye"></i></div>
                            <div>
                                <p class="stat-label">Estado del Portal</p>
                                <p class="stat-value online">En línea</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon blue"><i class="fas fa-calendar-check"></i></div>
                            <div>
                                <p class="stat-label">Última actualización</p>
                                <p class="stat-value small">Hoy</p>
                            </div>
                        </div>
                    </div>

                    <div class="welcome-banner">
                        <div>
                            <h3>Bienvenido al panel de administración</h3>
                            <p>Desde aquí podrás crear, editar y eliminar las noticias que aparecen en la página principal de Red Educativa México.</p>
                        </div>
                        <button onclick="cambiarVista('noticias', document.querySelectorAll('.nav-item')[1])" class="btn-gold">
                            Administrar Noticias
                        </button>
                    </div>
                </section>

                <!-- VISTA 2: NOTICIAS -->
                <section id="vista-noticias" class="vista hidden">
                    <div class="panel-card">
                        <div class="panel-card-header">
                            <h3>Noticias actuales</h3>
                            <input type="text" id="buscadorNoticias" onkeyup="filtrarNoticias()" placeholder="Buscar por título..." class="search-input">
                        </div>
                        <div class="table-wrap">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Título</th>
                                        <th>Categoría</th>
                                        <th>Fecha</th>
                                        <th class="text-right">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody id="tablaNoticias">
                                    <!-- Se llena con JS -->
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <!-- VISTA 3: PUBLICAR NOTICIA -->
                <section id="vista-nueva-noticia" class="vista hidden">
                    <div class="panel-card form-card">
                        <h3>Publicar nueva noticia</h3>
                        <p class="form-subtitle">Completa los campos para agregar una publicación al sitio web.</p>

                        <form id="formNoticia">
                            <div class="form-group">
                                <label for="noticiaTitulo">Título</label>
                                <input type="text" id="noticiaTitulo" class="form-control" required placeholder="Ej. Inscripciones abiertas 2027">
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="noticiaCategoria">Categoría</label>
                                    <select id="noticiaCategoria" class="form-control">
                                        <option value="Convocatoria">Convocatoria</option>
                                        <option value="Comunicado">Comunicado</option>
                                        <option value="Evento">Evento</option>
                                    </select>
                                </div>
                                <div class="form-group">
                                    <label for="noticiaFecha">Fecha</label>
                                    <input type="date" id="noticiaFecha" class="form-control" required>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="noticiaContenido">Contenido</label>
                                <textarea id="noticiaContenido" rows="4" class="form-control" required placeholder="Escribe el cuerpo de la noticia..."></textarea>
                            </div>

                            <div class="form-actions">
                                <button type="button" class="btn-secondary" onclick="cambiarVista('noticias', document.querySelectorAll('.nav-item')[1])">
                                    Cancelar
                                </button>
                                <button type="submit" class="btn-primary">
                                    <i class="fas fa-save"></i> Guardar Noticia
                                </button>
                            </div>
                        </form>
                    </div>
                </section>
            </main>
        </div>
    </div>

    <!-- Notificación Toast -->
    <div id="toast" class="toast hidden">
        <i class="fas fa-check-circle"></i>
        <span id="toastMsg">Acción completada</span>
    </div>

    <script>
        // Datos de demostración (luego los conectamos con fetch("/api/noticias/listar"))
        const btnLogout = document.getElementById("btnLogout"); // Ajusta el ID a tu botón

        if (btnLogout) {
            btnLogout.addEventListener("click", async () => {
                try {
                    await fetch("/api/usuarios/logout", {
                        method: "POST",
                        credentials: "include"
                    });
                } finally {
                    localStorage.removeItem("usuario");
                    window.location.replace("/pages/login.html"); // o "/index.html"
                }
            });
        }
        let noticias = [
            { id: 1, titulo: "Apertura de inscripciones Bachillerato 2027", categoria: "Convocatoria", fecha: "2026-12-18" },
            { id: 2, titulo: "Nuevos horarios para English For Life School", categoria: "Comunicado", fecha: "2026-12-15" },
            { id: 3, titulo: "Ceremonia de entrega de certificados SEP", categoria: "Evento", fecha: "2026-12-10" }
        ];

        function toggleSidebar() {
            document.getElementById("sidebar").classList.toggle("open");
            document.getElementById("sidebarOverlay").classList.toggle("active");
        }

        function cambiarVista(vista, boton) {
            document.querySelectorAll(".vista").forEach(el => el.classList.add("hidden"));
            document.getElementById(`vista-${vista}`).classList.remove("hidden");

            document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
            if (boton) boton.classList.add("active");

            const titulos = {
                "resumen": "Resumen General",
                "noticias": "Gestión de Noticias",
                "nueva-noticia": "Publicar Noticia"
            };
            document.getElementById("tituloPagina").textContent = titulos[vista] || "Panel Admin";

            if (window.innerWidth <= 768) {
                document.getElementById("sidebar").classList.remove("open");
                document.getElementById("sidebarOverlay").classList.remove("active");
            }
        }

        function renderNoticias(lista = noticias) {
            const tbody = document.getElementById("tablaNoticias");
            document.getElementById("statTotal").textContent = noticias.length;
            document.getElementById("badgeNoticias").textContent = noticias.length;
            tbody.innerHTML = "";

            if (lista.length === 0) {
                tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding: 2rem; color:#94a3b8;">No se encontraron noticias.</td></tr>`;
                return;
            }

            lista.forEach(n => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td style="font-weight: 500;">${n.titulo}</td>
                    <td><span class="tag-categoria">${n.categoria}</span></td>
                    <td style="color: #64748b;">${n.fecha}</td>
                    <td class="text-right">
                        <button class="btn-delete" onclick="eliminarNoticia(${n.id})" title="Eliminar">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }

        function filtrarNoticias() {
            const q = document.getElementById("buscadorNoticias").value.toLowerCase();
            renderNoticias(noticias.filter(n => n.titulo.toLowerCase().includes(q)));
        }

        function eliminarNoticia(id) {
            noticias = noticias.filter(n => n.id !== id);
            renderNoticias();
            mostrarToast("Noticia eliminada");
        }

        document.getElementById("formNoticia").addEventListener("submit", (e) => {
            e.preventDefault();
            noticias.unshift({
                id: Date.now(),
                titulo: document.getElementById("noticiaTitulo").value.trim(),
                categoria: document.getElementById("noticiaCategoria").value,
                fecha: document.getElementById("noticiaFecha").value
            });
            e.target.reset();
            renderNoticias();
            mostrarToast("Noticia publicada (demo)");
            cambiarVista("noticias", document.querySelectorAll(".nav-item")[1]);
        });

        function mostrarToast(msg) {
            const toast = document.getElementById("toast");
            document.getElementById("toastMsg").textContent = msg;
            toast.classList.remove("hidden");
            setTimeout(() => toast.classList.add("hidden"), 2500);
        }

        function cerrarSesion() {
            // En tu proyecto real:
            // await fetch("/api/usuarios/logout", { method: "POST" });
            // window.location.href = "/pages/login.html";
            mostrarToast("Sesión cerrada (demo)");
        }

        document.getElementById("noticiaFecha").valueAsDate = new Date();
        renderNoticias();
    </script>
</body>

</html>