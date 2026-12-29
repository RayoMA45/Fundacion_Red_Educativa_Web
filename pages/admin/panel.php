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
    <link rel="stylesheet" href="/assets/css/admin/panel.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.3/dist/chart.umd.min.js"></script>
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

                <button onclick="cambiarVista('categorias', this)" class="nav-item">
                    <i class="fas fa-tags"></i>
                    <span>Categorías</span>
                </button>

                <button onclick="cambiarVista('contactos', this)" class="nav-item">
                    <i class="fas fa-inbox"></i>
                    <span>Contactos</span>
                    <span id="badgeContactos" class="nav-badge">2</span>
                </button>
            </nav>

            <div class="sidebar-footer">
                <div class="admin-profile">
                    <div class="admin-avatar">A</div>
                    <div class="admin-info">
                        <p id="nombreAdmin" class="admin-name">
                            <?= htmlspecialchars($_SESSION['usuario_nombre'] ?? 'Administrador', ENT_QUOTES, 'UTF-8') ?>
                        </p>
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
                    <button onclick="abrirNuevaNoticiaDesdeTopbar()" class="btn-primary">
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
                            <div class="stat-icon gold"><i class="fa-solid fa-layer-group"></i></div>
                            <div>
                                <p class="stat-label">Categorias</p>
                                <p class="stat-value online">4</p>
                            </div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon blue"><i class="fa-solid fa-file-contract"></i></div>
                            <div>
                                <p class="stat-label">Formularios recibidos hoy</p>
                                <p class="stat-value small">12</p>
                            </div>
                        </div>
                    </div>

                    <div class="welcome-banner">
                        <div>
                            <h3>Bienvenido al panel de administración</h3>
                            <p>Desde aquí podrás crear, editar y eliminar las noticias que aparecen en la página
                                principal de Red Educativa México.</p>
                        </div>
                        <button onclick="cambiarVista('noticias', document.querySelectorAll('.nav-item')[1])"
                            class="btn-gold">
                            Administrar Noticias
                        </button>
                    </div>

                    <div class="panel-card chart-card">
                        <div class="panel-card-header">
                            <div>
                                <h3>Formularios recibidos por semana</h3>
                                <p class="form-subtitle">Últimas 6 semanas (datos de prueba hasta conectar API)</p>
                            </div>
                            <span id="totalFormulariosSemana" class="tag-categoria">Total: 148</span>
                        </div>
                        <div class="chart-container">
                            <canvas id="graficaFormulariosSemana"></canvas>
                        </div>
                    </div>
                </section>

                <!-- VISTA 2: NOTICIAS (incluye formulario adjunto) -->
                <section id="vista-noticias" class="vista hidden">
                    <div id="cajaFormNoticia" class="panel-card form-card hidden" style="margin-bottom: 1.5rem;">
                        <div class="panel-card-header">
                            <div>
                                <h3>Publicar nueva noticia</h3>
                                <p class="form-subtitle">Completa los campos para agregar una publicación al sitio web.
                                </p>
                            </div>
                            <button type="button" class="btn-secondary" onclick="toggleFormNoticia(false)">
                                <i class="fas fa-times"></i> Cerrar
                            </button>
                        </div>

                        <form id="formNoticia">
                            <div class="form-group">
                                <label for="noticiaTitulo">Título</label>
                                <input type="text" id="noticiaTitulo" class="form-control" required
                                    placeholder="Ej. Inscripciones abiertas 2027">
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
                                <textarea id="noticiaContenido" rows="4" class="form-control" required
                                    placeholder="Escribe el cuerpo de la noticia..."></textarea>
                            </div>

                            <div class="form-actions">
                                <button type="button" class="btn-secondary" onclick="toggleFormNoticia(false)">
                                    Cancelar
                                </button>
                                <button type="submit" class="btn-primary">
                                    <i class="fas fa-save"></i> Guardar Noticia
                                </button>
                            </div>
                        </form>
                    </div>

                    <div class="panel-card">
                        <div class="panel-card-header">
                            <h3>Noticias actuales</h3>
                            <div style="display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap;">
                                <input type="text" id="buscadorNoticias" onkeyup="filtrarNoticias()"
                                    placeholder="Buscar por título..." class="search-input">
                                <button type="button" class="btn-primary" onclick="toggleFormNoticia(true)">
                                    <i class="fas fa-plus"></i> Nueva noticia
                                </button>
                            </div>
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
                                <tbody id="tablaNoticias"></tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <!-- VISTA 3: CATEGORÍAS -->
                <section id="vista-categorias" class="vista hidden">
                    <div class="panel-card form-card" style="margin-bottom: 1.5rem;">
                        <h3>Nueva categoría</h3>
                        <p class="form-subtitle">Organiza las noticias y convocatorias del portal.</p>

                        <form id="formCategoria" class="form-row">
                            <div class="form-group">
                                <label for="categoriaNombre">Nombre</label>
                                <input type="text" id="categoriaNombre" class="form-control" required
                                    placeholder="Ej. Becas">
                            </div>
                            <div class="form-group">
                                <label for="categoriaSlug">Slug / Identificador</label>
                                <input type="text" id="categoriaSlug" class="form-control" required
                                    placeholder="Ej. becas">
                            </div>
                            <div class="form-actions" style="align-items: flex-end;">
                                <button type="submit" class="btn-primary">
                                    <i class="fas fa-plus"></i> Agregar
                                </button>
                            </div>
                        </form>
                    </div>

                    <div class="panel-card">
                        <div class="panel-card-header">
                            <h3>Categorías registradas</h3>
                        </div>
                        <div class="table-wrap">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Nombre</th>
                                        <th>Slug</th>
                                        <th class="text-right">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody id="tablaCategorias"></tbody>
                            </table>
                        </div>
                    </div>
                </section>

                <!-- VISTA 4: CONTACTOS -->
                <section id="vista-contactos" class="vista hidden">
                    <div class="panel-card">
                        <div class="panel-card-header">
                            <div>
                                <h3>Mensajes de contacto</h3>
                                <p class="form-subtitle">Solicitudes enviadas desde el formulario público.</p>
                            </div>
                            <select id="filtroEstadoContacto" class="form-control" style="max-width: 190px;"
                                onchange="renderContactos()">
                                <option value="todos">Todos</option>
                                <option value="nuevo">Nuevos</option>
                                <option value="atendido">Atendidos</option>
                            </select>
                        </div>

                        <div class="table-wrap">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Nombre</th>
                                        <th>Contacto</th>
                                        <th>Motivo / Programa</th>
                                        <th>Fecha / Estado</th>
                                        <th class="text-right">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody id="tablaContactos"></tbody>
                            </table>
                        </div>

                        <div class="pagination-bar" style="display:flex; justify-content:space-between; align-items:center; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
                            <small id="infoPaginacionContactos" style="color:#64748b;">Mostrando 0 de 0</small>
                            <div style="display:flex; gap:0.5rem; align-items:center;">
                                <button type="button" id="btnPrevContactos" class="btn-secondary" onclick="cambiarPaginaContactos(-1)">
                                    <i class="fas fa-chevron-left"></i> Anterior
                                </button>
                                <span id="paginaActualContactos" style="font-weight:600; min-width:70px; text-align:center;">1 / 1</span>
                                <button type="button" id="btnNextContactos" class="btn-secondary" onclick="cambiarPaginaContactos(1)">
                                    Siguiente <i class="fas fa-chevron-right"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

            </main>
        </div>
    </div>

   <script src="/assets/js/admin/panel.js"></script>

    <!-- Notificación Toast -->
    <div id="toast" class="toast hidden">
        <i class="fas fa-check-circle"></i>
        <span id="toastMsg">Acción completada</span>
    </div>

    <!-- Modal Detalle de Contacto -->
    <div id="modalContacto" class="modal-overlay hidden" onclick="cerrarModalContacto(event)">
        <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalContactoNombre">
            <div class="modal-header">
                <div>
                    <h3 id="modalContactoNombre">Detalle del mensaje</h3>
                    <p id="modalContactoFecha" class="form-subtitle"></p>
                </div>
                <button type="button" class="btn-secondary" onclick="cerrarModalContacto()" aria-label="Cerrar modal">
                    <i class="fas fa-times"></i>
                </button>
            </div>

            <div class="modal-body">
                <div class="modal-meta">
                    <p><strong>Correo:</strong> <span id="modalContactoCorreo"></span></p>
                    <p><strong>Teléfono:</strong> <span id="modalContactoTelefono"></span></p>
                    <p><strong>Motivo:</strong> <span id="modalContactoMotivo"></span></p>
                    <p><strong>Estado:</strong> <span id="modalContactoEstado" class="tag-categoria"></span></p>
                </div>

                <div class="modal-comentario">
                    <strong>Comentario completo</strong>
                    <p id="modalContactoComentario"></p>
                </div>
            </div>

            <div class="modal-footer">
                <!-- Vista normal -->
                <div id="modalAccionesNormales" style="display:flex; gap:0.6rem; align-items:center; flex-wrap:wrap;">
                    <button type="button" id="btnModalEstado" class="btn-secondary"></button>
                    <button type="button" id="btnModalEliminar" class="btn-delete" onclick="pedirConfirmacionEliminarContacto()">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>

                <!-- Confirmación integrada (sin alert/confirm del navegador) -->
                <div id="modalConfirmarEliminar" class="hidden" style="display:flex; gap:0.6rem; align-items:center; flex-wrap:wrap; width:100%; justify-content:space-between;">
                    <span style="font-size:0.9rem; color:#5A0C28; font-weight:600;">
                        ¿Eliminar este mensaje? No se puede deshacer.
                    </span>
                    <div style="display:flex; gap:0.5rem;">
                        <button type="button" class="btn-secondary" onclick="cancelarConfirmacionEliminarContacto()">
                            Cancelar
                        </button>
                        <button type="button" id="btnConfirmarEliminarDefinitivo" class="btn-delete">
                            <i class="fas fa-trash"></i> Sí, eliminar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>

</html>