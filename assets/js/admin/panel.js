let graficaFormularios = null;

const CONTACTOS_POR_PAGINA = 15;
let paginaContactos = 1;

function cambiarPaginaContactos(delta) {
    paginaContactos += delta;
    renderContactos();
}

// Datos estáticos iniciales (reemplazables por tu endpoint en servidor)
const datosFormulariosDemo = {
    labels: ["Sem 1", "Sem 2", "Sem 3", "Sem 4", "Sem 5", "Sem 6"],
    valores: [18, 24, 19, 31, 27, 29]
};

function renderGraficaFormularios({ labels, valores }) {
    const canvas = document.getElementById("graficaFormulariosSemana");
    if (!canvas || typeof Chart === "undefined") return;

    const total = valores.reduce((acc, n) => acc + Number(n || 0), 0);
    const badgeTotal = document.getElementById("totalFormulariosSemana");
    if (badgeTotal) badgeTotal.textContent = `Total: ${total}`;

    const ctx = canvas.getContext("2d");
    const gradienteVino = ctx.createLinearGradient(0, 0, 0, 300);
    gradienteVino.addColorStop(0, "rgba(90, 12, 40, 0.28)");
    gradienteVino.addColorStop(1, "rgba(90, 12, 40, 0.02)");

    if (graficaFormularios) {
        graficaFormularios.data.labels = labels;
        graficaFormularios.data.datasets[0].data = valores;
        graficaFormularios.update();
        return;
    }

    graficaFormularios = new Chart(ctx, {
        type: "line",
        data: {
            labels,
            datasets: [{
                label: "Formularios recibidos",
                data: valores,
                borderColor: "#5A0C28",
                backgroundColor: gradienteVino,
                pointBackgroundColor: "#D4AF37",
                pointBorderColor: "#5A0C28",
                pointRadius: 5,
                pointHoverRadius: 7,
                borderWidth: 3,
                fill: true,
                tension: 0.35
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { precision: 0 },
                    grid: { color: "rgba(148, 163, 184, 0.2)" }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
}

// Dinámica: al subir al servidor, llama a esta función en lugar de usar solo el demo
async function cargarGraficaFormularios() {
    try {
        const res = await fetch("/api/contacto/estadisticas-semanales", {
            method: "GET",
            credentials: "include"
        });
        const data = await res.json();
        console.log(data);
        if (res.ok && data.ok && Array.isArray(data.labels) && Array.isArray(data.valores)) {
            renderGraficaFormularios({ labels: data.labels, valores: data.valores });
            return;
        }
    } catch (error) {
        console.warn("Usando datos demo para la gráfica:", error);
    }

    renderGraficaFormularios(datosFormulariosDemo);
}

// --- NAVEGACIÓN Y SIDEBAR ---
function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("open");
    document.getElementById("sidebarOverlay").classList.toggle("active");
}

function cambiarVista(vista, boton) {
    document.querySelectorAll(".vista").forEach(el => el.classList.add("hidden"));
    const seccion = document.getElementById(`vista-${vista}`);
    if (seccion) seccion.classList.remove("hidden");

    document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
    if (boton) boton.classList.add("active");

    const titulos = {
        "resumen": "Resumen General",
        "noticias": "Gestión de Noticias",
        "categorias": "Categorías",
        "contactos": "Contactos Recibidos"
    };
    document.getElementById("tituloPagina").textContent = titulos[vista] || "Panel Admin";

    if (vista === "contactos") {
        cargarContactos();
    }

    if (window.innerWidth <= 768) {
        document.getElementById("sidebar").classList.remove("open");
        document.getElementById("sidebarOverlay").classList.remove("active");
    }
}

function toggleFormNoticia(mostrar) {
    const caja = document.getElementById("cajaFormNoticia");
    if (!caja) return;
    caja.classList.toggle("hidden", !mostrar);
    if (mostrar) {
        caja.scrollIntoView({ behavior: "smooth", block: "nearest" });
        document.getElementById("noticiaTitulo")?.focus();
    }
}

function abrirNuevaNoticiaDesdeTopbar() {
    const navNoticias = document.querySelectorAll(".nav-item")[1];
    cambiarVista("noticias", navNoticias);
    toggleFormNoticia(true);
}

// --- NOTICIAS (DEMO LOCAL) ---
let noticias = [
    { id: 1, titulo: "Apertura de inscripciones Bachillerato 2027", categoria: "Convocatoria", fecha: "2026-12-18" },
    { id: 2, titulo: "Nuevos horarios para English For Life School", categoria: "Comunicado", fecha: "2026-12-15" },
    { id: 3, titulo: "Ceremonia de entrega de certificados SEP", categoria: "Evento", fecha: "2026-12-10" }
];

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

document.getElementById("formNoticia")?.addEventListener("submit", (e) => {
    e.preventDefault();
    noticias.unshift({
        id: Date.now(),
        titulo: document.getElementById("noticiaTitulo").value.trim(),
        categoria: document.getElementById("noticiaCategoria").value,
        fecha: document.getElementById("noticiaFecha").value
    });
    e.target.reset();
    document.getElementById("noticiaFecha").valueAsDate = new Date();
    renderNoticias();
    toggleFormNoticia(false);
    mostrarToast("Noticia publicada (demo)");
    cambiarVista("noticias", document.querySelectorAll(".nav-item")[1]);
});

// --- CATEGORÍAS (DEMO LOCAL) ---
let categorias = [
    { id: 1, nombre: "Convocatoria", slug: "convocatoria" },
    { id: 2, nombre: "Comunicado", slug: "comunicado" },
    { id: 3, nombre: "Evento", slug: "evento" }
];

function sincronizarSelectCategorias() {
    const select = document.getElementById("noticiaCategoria");
    if (!select) return;
    select.innerHTML = categorias
        .map(c => `<option value="${c.nombre}">${c.nombre}</option>`)
        .join("");
}

function renderCategorias() {
    const tbody = document.getElementById("tablaCategorias");
    if (!tbody) return;

    tbody.innerHTML = categorias.map(c => `
        <tr>
            <td style="font-weight: 500;">${c.nombre}</td>
            <td style="color: #64748b;">${c.slug}</td>
            <td class="text-right">
                <button class="btn-delete" onclick="eliminarCategoria(${c.id})" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join("");

    sincronizarSelectCategorias();
}

function eliminarCategoria(id) {
    categorias = categorias.filter(c => c.id !== id);
    renderCategorias();
    mostrarToast("Categoría eliminada");
}

document.getElementById("formCategoria")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("categoriaNombre").value.trim();
    const slugInput = document.getElementById("categoriaSlug").value.trim().toLowerCase();
    const slug = (slugInput || nombre)
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

    categorias.push({ id: Date.now(), nombre, slug });
    e.target.reset();
    renderCategorias();
    mostrarToast("Categoría agregada");
});

// --- CONTACTOS (API REAL) ---
let contactos = [];

async function cargarContactos() {
    const tbody = document.getElementById("tablaContactos");
    if (tbody) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 1.5rem; color:#64748b;">Cargando mensajes...</td></tr>`;
    }

    try {
        const res = await fetch("/api/contacto/listar", {
            method: "GET",
            credentials: "include"
        });
        const data = await res.json();

        if (res.ok && data.ok && Array.isArray(data.datos)) {
            contactos = data.datos;
            renderContactos();
            actualizarStatHoy();
        } else {
            mostrarToast(data.mensaje || "No se pudieron cargar los contactos.");
        }
    } catch (error) {
        console.error("Error al cargar contactos:", error);
        if (tbody) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 1.5rem; color:crimson;">Error al conectar con el servidor.</td></tr>`;
        }
    }
}

function pedirConfirmacionEliminarContacto() {
    document.getElementById("modalAccionesNormales")?.classList.add("hidden");
    document.getElementById("modalConfirmarEliminar")?.classList.remove("hidden");

    const btnConfirmar = document.getElementById("btnConfirmarEliminarDefinitivo");
    if (btnConfirmar) {
        btnConfirmar.onclick = async () => {
            if (!contactoSeleccionadoId) return;
            await eliminarContacto(contactoSeleccionadoId);
            cerrarModalContacto();
        };
    }
}

function cancelarConfirmacionEliminarContacto() {
    document.getElementById("modalConfirmarEliminar")?.classList.add("hidden");
    document.getElementById("modalAccionesNormales")?.classList.remove("hidden");
}

function abrirModalContacto(id) {
    document.getElementById("modalAccionesNormales")?.classList.remove("hidden");
    document.getElementById("modalConfirmarEliminar")?.classList.add("hidden");
    const contacto = contactos.find(c => Number(c.id) === Number(id));
    if (!contacto) return;

    contactoSeleccionadoId = contacto.id;
    const esNuevo = contacto.estado === "nuevo";

    document.getElementById("modalContactoNombre").textContent = contacto.nombre;
    document.getElementById("modalContactoFecha").textContent =
        `Recibido: ${(contacto.fecha_registro || "").slice(0, 16).replace("T", " ")}`;
    document.getElementById("modalContactoCorreo").textContent = contacto.correo;
    document.getElementById("modalContactoTelefono").textContent = contacto.telefono;
    document.getElementById("modalContactoMotivo").textContent = contacto.motivo;

    const badgeEstado = document.getElementById("modalContactoEstado");
    if (badgeEstado) badgeEstado.textContent = esNuevo ? "Nuevo" : "Atendido";

    document.getElementById("modalContactoComentario").textContent =
        contacto.comentario && contacto.comentario.trim() !== ""
            ? contacto.comentario
            : "Sin comentario adicional.";

    const btnEstado = document.getElementById("btnModalEstado");
    if (btnEstado) {
        btnEstado.innerHTML = `<i class="fas ${esNuevo ? "fa-check" : "fa-undo"}"></i> ${esNuevo ? "Marcar atendido" : "Reabrir como nuevo"}`;
        btnEstado.onclick = async () => {
            await alternarEstadoContacto(contacto.id, contacto.estado);
            const actualizado = contactos.find(c => Number(c.id) === Number(contacto.id));
            if (actualizado) abrirModalContacto(actualizado.id);
        };
    }

    const btnEliminar = document.getElementById("btnModalEliminar");
    if (btnEliminar) {
        btnEliminar.onclick = async () => {
            const seguro = window.confirm(
                `¿Estás seguro de eliminar el mensaje de "${contacto.nombre}"? Esta acción no se puede deshacer.`
            );
            if (!seguro) return;

            await eliminarContacto(contacto.id);
            cerrarModalContacto();
        };
    }

    document.getElementById("modalContacto")?.classList.remove("hidden");
}

let contactoSeleccionadoId = null;

function escaparHTML(texto = "") {
    return String(texto)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function recortarTexto(texto = "", max = 70) {
    const limpio = String(texto).trim();
    if (limpio.length <= max) return limpio;
    return limpio.slice(0, max).trimEnd() + "…";
}

function renderContactos() {
    const tbody = document.getElementById("tablaContactos");
    const filtro = document.getElementById("filtroEstadoContacto")?.value || "todos";
    if (!tbody) return;

    const pendientes = contactos.filter(c => c.estado === "nuevo").length;
    const badge = document.getElementById("badgeContactos");
    if (badge) badge.textContent = pendientes;

    const lista = filtro === "todos"
        ? contactos
        : contactos.filter(c => c.estado === filtro);

    const totalPaginas = Math.max(1, Math.ceil(lista.length / CONTACTOS_POR_PAGINA));
    if (paginaContactos > totalPaginas) paginaContactos = totalPaginas;
    if (paginaContactos < 1) paginaContactos = 1;

    const inicio = (paginaContactos - 1) * CONTACTOS_POR_PAGINA;
    const paginaItems = lista.slice(inicio, inicio + CONTACTOS_POR_PAGINA);

    const info = document.getElementById("infoPaginacionContactos");
    const indicador = document.getElementById("paginaActualContactos");
    const btnPrev = document.getElementById("btnPrevContactos");
    const btnNext = document.getElementById("btnNextContactos");

    if (info) {
        info.textContent = lista.length === 0
            ? "Mostrando 0 de 0"
            : `Mostrando ${inicio + 1}–${inicio + paginaItems.length} de ${lista.length}`;
    }
    if (indicador) indicador.textContent = `${paginaContactos} / ${totalPaginas}`;
    if (btnPrev) btnPrev.disabled = paginaContactos <= 1;
    if (btnNext) btnNext.disabled = paginaContactos >= totalPaginas;

    if (lista.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding: 2rem; color:#94a3b8;">No hay mensajes en este filtro.</td></tr>`;
        return;
    }

    tbody.innerHTML = paginaItems.map(c => {
    const fechaCorta = escaparHTML((c.fecha_registro || "").slice(0, 16).replace("T", " "));
    const esNuevo = c.estado === "nuevo";
    const previewComentario = c.comentario
        ? `<small class="comentario-preview">${escaparHTML(recortarTexto(c.comentario, 45))}</small>`
        : "";

    return `
        <tr>
            <td style="font-weight: 500;">${escaparHTML(c.nombre)}</td>
            <td style="color: #64748b; font-size: 0.9rem;">
                ${escaparHTML(c.telefono)}<br>${escaparHTML(c.correo)}
            </td>
            <td>
                <div>${escaparHTML(c.motivo)}</div>
                ${previewComentario}
            </td>
            <td>
                <div class="fecha-estado-stack">
                    <small>${fechaCorta}</small>
                    <span class="tag-categoria">${esNuevo ? "Nuevo" : "Atendido"}</span>
                </div>
            </td>
            <td class="text-right" style="white-space: nowrap;">
                <button class="btn-secondary" onclick="abrirModalContacto(${c.id})" title="Ver mensaje completo">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-secondary" onclick="alternarEstadoContacto(${c.id}, '${c.estado}')"
                    title="${esNuevo ? "Marcar como atendido" : "Reabrir como nuevo"}">
                    <i class="fas ${esNuevo ? "fa-check" : "fa-undo"}"></i>
                </button>
            </td>
        </tr>
    `;
}).join("");
}

function abrirModalContacto(id) {
    const contacto = contactos.find(c => Number(c.id) === Number(id));
    if (!contacto) return;

    contactoSeleccionadoId = contacto.id;
    const esNuevo = contacto.estado === "nuevo";

    document.getElementById("modalContactoNombre").textContent = contacto.nombre;
    document.getElementById("modalContactoFecha").textContent = `Recibido: ${(contacto.fecha_registro || "").slice(0, 16).replace("T", " ")}`;
    document.getElementById("modalContactoCorreo").textContent = contacto.correo;
    document.getElementById("modalContactoTelefono").textContent = contacto.telefono;
    document.getElementById("modalContactoMotivo").textContent = contacto.motivo;

    const badgeEstado = document.getElementById("modalContactoEstado");
    badgeEstado.textContent = esNuevo ? "Nuevo" : "Atendido";

    document.getElementById("modalContactoComentario").textContent =
        contacto.comentario && contacto.comentario.trim() !== ""
            ? contacto.comentario
            : "Sin comentario adicional.";

    const btnEstado = document.getElementById("btnModalEstado");
    btnEstado.innerHTML = `<i class="fas ${esNuevo ? "fa-check" : "fa-undo"}"></i> ${esNuevo ? "Marcar atendido" : "Reabrir como nuevo"}`;
    btnEstado.onclick = async () => {
        await alternarEstadoContacto(contacto.id, contacto.estado);
        const actualizado = contactos.find(c => Number(c.id) === Number(contacto.id));
        if (actualizado) abrirModalContacto(actualizado.id);
    };

    const btnEliminar = document.getElementById("btnModalEliminar");
    if (btnEliminar) {
        btnEliminar.onclick = async () => {
            const seguro = window.confirm(
                `¿Estás seguro de eliminar el mensaje de "${contacto.nombre}"? Esta acción no se puede deshacer.`
            );
            if (!seguro) return;

            await eliminarContacto(contacto.id);
            cerrarModalContacto();
        };
    }

    document.getElementById("modalContacto").classList.remove("hidden");
}

function cerrarModalContacto(event) {
    if (event && event.target.id !== "modalContacto") return;
    contactoSeleccionadoId = null;
    document.getElementById("modalContacto")?.classList.add("hidden");
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModalContacto();
});

async function alternarEstadoContacto(id, estadoActual) {
    const nuevoEstado = estadoActual === "nuevo" ? "atendido" : "nuevo";

    try {
        const res = await fetch("/api/contacto/estado", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ id, estado: nuevoEstado })
        });
        const data = await res.json();

        if (res.ok && data.ok) {
            contactos = contactos.map(c =>
                Number(c.id) === Number(id) ? { ...c, estado: nuevoEstado } : c
            );
            renderContactos();
            mostrarToast(`Marcado como ${nuevoEstado}`);
        } else {
            mostrarToast(data.mensaje || "No se pudo actualizar el estado.");
        }
    } catch (error) {
        console.error("Error al actualizar estado:", error);
        mostrarToast("Error de conexión al actualizar.");
    }
}

async function eliminarContacto(id) {
    try {
        const res = await fetch("/api/contacto/eliminar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ id })
        });
        const data = await res.json();

        if (res.ok && data.ok) {
            contactos = contactos.filter(c => Number(c.id) !== Number(id));
            renderContactos();
            actualizarStatHoy();
            mostrarToast(data.mensaje || "Mensaje eliminado");
        } else {
            mostrarToast(data.mensaje || "No se pudo eliminar.");
        }
    } catch (error) {
        console.error("Error al eliminar contacto:", error);
        mostrarToast("Error de conexión al eliminar.");
    }
}

function actualizarStatHoy() {
    const hoy = new Date().toISOString().slice(0, 10);
    const totalHoy = contactos.filter(c => (c.fecha_registro || "").startsWith(hoy)).length;
    const statHoy = document.querySelector(".stat-value.small");
    if (statHoy) statHoy.textContent = totalHoy;
}

// --- UTILIDADES Y SESIÓN ---
function mostrarToast(msg) {
    const toast = document.getElementById("toast");
    document.getElementById("toastMsg").textContent = msg;
    toast.classList.remove("hidden");
    setTimeout(() => toast.classList.add("hidden"), 2500);
}

async function cerrarSesion() {
    try {
        await fetch("/api/usuarios/logout", {
            method: "POST",
            credentials: "include"
        });
    } finally {
        localStorage.removeItem("usuario");
        mostrarToast("Sesión cerrada");

        setTimeout(() => {
            window.location.replace("/pages/login.html"); // o "/index.html"
        }, 800);
    }
}

// --- INICIALIZACIÓN ---
const inputFechaNoticia = document.getElementById("noticiaFecha");
if (inputFechaNoticia) inputFechaNoticia.valueAsDate = new Date();

renderNoticias();
renderCategorias();
renderGraficaFormularios(datosFormulariosDemo);
cargarContactos();
// Cuando tengas el endpoint listo en servidor, descomenta:
cargarGraficaFormularios();