// Rutas relativas: funciona en cualquier puerto (8000, 8001, ...)
const API_URL = "/api/v1";

const ACTIVO_OPS = [
    { value: "true", label: "Activo" },
    { value: "false", label: "Inactivo" }
];

const modulos = {
    estudiantes: {
        titulo: "Estudiantes",
        singular: "estudiante",
        endpoint: "estudiantes",
        columnas: [
            ["cuenta", "CUENTA"],
            ["nombres", "NOMBRES"],
            ["apellidos", "APELLIDOS"],
            ["correo", "CORREO"],
            ["carrera_nombre", "CARRERA"],
            ["estado", "ESTADO"]
        ],
        campos: [
            { id: "cuenta", label: "Número de cuenta", required: true },
            { id: "nombres", label: "Nombres", required: true },
            { id: "apellidos", label: "Apellidos", required: true },
            { id: "correo", label: "Correo electrónico", type: "email", required: true },
            { id: "telefono", label: "Teléfono", optional: true },
            { id: "fecha_nacimiento", label: "Fecha de nacimiento", type: "date", required: true },
            { id: "carrera_id", label: "Carrera", type: "select", source: "carreras", required: true },
            { id: "estado", label: "Estado", type: "select", options: ["ACTIVO", "INACTIVO", "GRADUADO"], required: true }
        ]
    },

    carreras: {
        titulo: "Carreras",
        singular: "carrera",
        endpoint: "carreras",
        columnas: [
            ["codigo", "CÓDIGO"],
            ["nombre", "NOMBRE"],
            ["duracion_anios", "DURACIÓN (AÑOS)"],
            ["activo", "ESTADO"]
        ],
        campos: [
            { id: "codigo", label: "Código", required: true },
            { id: "nombre", label: "Nombre", required: true },
            { id: "duracion_anios", label: "Duración en años", type: "number", min: 1, max: 10, required: true },
            { id: "activo", label: "Estado", type: "select", options: ACTIVO_OPS, required: true }
        ]
    },

    docentes: {
        titulo: "Docentes",
        singular: "docente",
        endpoint: "docentes",
        columnas: [
            ["numero_empleado", "N.º EMPLEADO"],
            ["nombres", "NOMBRES"],
            ["apellidos", "APELLIDOS"],
            ["correo", "CORREO ELECTRÓNICO"],
            ["especialidad", "ESPECIALIDAD"],
            ["estado", "ESTADO"]
        ],
        campos: [
            { id: "numero_empleado", label: "Número de empleado", required: true },
            { id: "nombres", label: "Nombres", required: true },
            { id: "apellidos", label: "Apellidos", required: true },
            { id: "correo", label: "Correo electrónico", type: "email", required: true },
            { id: "especialidad", label: "Especialidad", required: true },
            { id: "estado", label: "Estado", type: "select", options: ["ACTIVO", "INACTIVO"], required: true }
        ]
    },

    asignaturas: {
        titulo: "Asignaturas",
        singular: "asignatura",
        endpoint: "asignaturas",
        columnas: [
            ["codigo", "CÓDIGO"],
            ["nombre", "NOMBRE"],
            ["unidades_valorativas", "UNIDADES"],
            ["carrera_nombre", "CARRERA"],
            ["activo", "ESTADO"]
        ],
        campos: [
            { id: "codigo", label: "Código", required: true },
            { id: "nombre", label: "Nombre", required: true },
            { id: "unidades_valorativas", label: "Unidades valorativas", type: "number", min: 1, max: 8, required: true },
            { id: "carrera_id", label: "Carrera", type: "select", source: "carreras", required: true },
            { id: "requisito_id", label: "Asignatura requisito (opcional)", type: "select", source: "asignaturas", optional: true },
            { id: "activo", label: "Estado", type: "select", options: ACTIVO_OPS, required: true }
        ]
    },

    // La API pide anio + numero (el nombre, ej. "2026-3", lo genera ella)
    periodos: {
        titulo: "Períodos",
        singular: "período",
        endpoint: "periodos",
        columnas: [
            ["nombre", "PERÍODO"],
            ["anio", "AÑO"],
            ["numero", "N.º"],
            ["fecha_inicio", "INICIO"],
            ["fecha_fin", "FIN"],
            ["activo", "ESTADO"]
        ],
        campos: [
            { id: "anio", label: "Año", type: "number", min: 2020, max: 2100, required: true },
            { id: "numero", label: "Número de período (1 a 3)", type: "number", min: 1, max: 3, required: true },
            { id: "fecha_inicio", label: "Fecha de inicio", type: "date", required: true },
            { id: "fecha_fin", label: "Fecha de finalización", type: "date", required: true },
            { id: "activo", label: "Estado", type: "select", options: ACTIVO_OPS, required: true }
        ]
    },

    aulas: {
        titulo: "Aulas",
        singular: "aula",
        endpoint: "aulas",
        columnas: [
            ["codigo", "CÓDIGO"],
            ["edificio", "EDIFICIO"],
            ["capacidad", "CAPACIDAD"],
            ["activo", "ESTADO"]
        ],
        campos: [
            { id: "codigo", label: "Código de aula", required: true },
            { id: "edificio", label: "Edificio", required: true },
            { id: "capacidad", label: "Capacidad", type: "number", min: 1, max: 200, required: true },
            { id: "activo", label: "Estado", type: "select", options: ACTIVO_OPS, required: true }
        ]
    },

    secciones: {
        titulo: "Secciones",
        singular: "sección",
        endpoint: "secciones",
        columnas: [
            ["codigo", "CÓDIGO"],
            ["asignatura_nombre", "ASIGNATURA"],
            ["docente_nombre", "DOCENTE"],
            ["periodo_nombre", "PERÍODO"],
            ["aula_codigo", "AULA"],
            ["dias", "DÍAS"],
            ["hora_inicio", "INICIO"],
            ["hora_fin", "FIN"],
            ["matriculados", "MATRICULADOS"],
            ["estado", "ESTADO"]
        ],
        campos: [
            { id: "codigo", label: "Código de sección", required: true },
            { id: "asignatura_id", label: "Asignatura", type: "select", source: "asignaturas", required: true },
            { id: "docente_id", label: "Docente", type: "select", source: "docentes", required: true },
            { id: "periodo_id", label: "Período", type: "select", source: "periodos", required: true },
            { id: "aula_id", label: "Aula (opcional)", type: "select", source: "aulas", optional: true },
            { id: "dias", label: "Días (ej. LU-MI)", required: true },
            { id: "hora_inicio", label: "Hora de inicio", type: "time", required: true },
            { id: "hora_fin", label: "Hora de finalización", type: "time", required: true },
            { id: "cupo_maximo", label: "Cupo máximo", type: "number", min: 1, max: 200, required: true },
            { id: "estado", label: "Estado", type: "select", options: ["ABIERTA", "CERRADA", "FINALIZADA"], required: true }
        ]
    },

    matriculas: {
        titulo: "Matrículas",
        singular: "matrícula",
        endpoint: "matriculas",
        columnas: [
            ["estudiante_cuenta", "CUENTA"],
            ["estudiante_nombre", "ESTUDIANTE"],
            ["asignatura_codigo", "ASIGNATURA"],
            ["seccion_codigo", "SECCIÓN"],
            ["periodo_nombre", "PERÍODO"],
            ["fecha_matricula", "FECHA"],
            ["estado", "ESTADO"]
        ],
        campos: [
            { id: "estudiante_id", label: "Estudiante", type: "select", source: "estudiantes", required: true },
            { id: "seccion_id", label: "Sección disponible", type: "select", source: "seccionesDisponibles", required: true }
        ]
    },

    // La API guarda 3 parciales por matrícula (PUT /calificaciones/matricula/{id})
    calificaciones: {
        titulo: "Calificaciones",
        singular: "calificación",
        endpoint: "calificaciones",
        columnas: [
            ["estudiante_cuenta", "CUENTA"],
            ["estudiante_nombre", "ESTUDIANTE"],
            ["asignatura_nombre", "ASIGNATURA"],
            ["seccion_codigo", "SECCIÓN"],
            ["primer_parcial", "P1"],
            ["segundo_parcial", "P2"],
            ["tercer_parcial", "P3"],
            ["nota_final", "NOTA FINAL"],
            ["resultado", "RESULTADO"]
        ],
        campos: [
            { id: "matricula_id", label: "Matrícula", type: "select", source: "matriculas", required: true },
            { id: "primer_parcial", label: "Primer parcial (0 - 100)", type: "number", min: 0, max: 100, step: "0.01", required: true },
            { id: "segundo_parcial", label: "Segundo parcial (0 - 100)", type: "number", min: 0, max: 100, step: "0.01", required: true },
            { id: "tercer_parcial", label: "Tercer parcial (0 - 100)", type: "number", min: 0, max: 100, step: "0.01", required: true },
            { id: "observacion", label: "Observación (opcional)", optional: true }
        ]
    },

    reportes: {
        titulo: "Reportes",
        singular: "reporte",
        endpoint: "reportes",
        soloLectura: true,
        columnas: [
            ["modulo", "MÓDULO"],
            ["descripcion", "DESCRIPCIÓN"],
            ["total", "TOTAL"]
        ],
        campos: []
    }
};

const MODULOS_DOCENTE = ["inicio", "secciones", "matriculas", "calificaciones", "reportes"];

let sesionActual = null;
let moduloActual = "inicio";
let registros = [];
let idPendiente = null;
let accionPendiente = null;

let modalRegistro = null;
let modalEliminar = null;
let modalVer = null;

document.addEventListener("DOMContentLoaded", () => {

    // 1) Primero lo que NO depende de Bootstrap (así el login siempre funciona)
    document.getElementById("formLogin").addEventListener("submit", manejarLogin);
    document.getElementById("btnCerrarSesion").addEventListener("click", cerrarSesion);

    document.querySelectorAll("[data-modulo]").forEach(link => {
        link.addEventListener("click", e => {
            e.preventDefault();
            abrirModulo(link.dataset.modulo);
        });
    });

    document.getElementById("btnNuevo").addEventListener("click", nuevoRegistro);
    document.getElementById("btnActualizar").addEventListener("click", () => {
        if (moduloActual === "inicio") cargarInicio();
        else if (moduloActual === "reportes") cargarReportes();
        else cargarModulo();
    });
    document.getElementById("buscar").addEventListener("input", aplicarFiltro);
    document.getElementById("formRegistro").addEventListener("submit", guardarRegistro);
    document.getElementById("btnConfirmarEliminar").addEventListener("click", confirmarAccion);

    // 2) Bootstrap después, y protegido
    if (typeof bootstrap !== "undefined") {
        modalRegistro = new bootstrap.Modal(document.getElementById("modalRegistro"));
        modalEliminar = new bootstrap.Modal(document.getElementById("modalEliminar"));
        crearModalVer();
    } else {
        console.error("Bootstrap no cargó: revisa tu conexión a cdn.jsdelivr.net");
    }

    // 3) Siempre empezar en el login
    sessionStorage.removeItem("sesionAcademica8000");
    mostrarPantallaLogin();
});

function seleccionarPerfil(rol) {
    const inputUsuario = document.getElementById("loginUsuario");
    const inputPassword = document.getElementById("loginPassword");

    if (rol === "docente") {
        inputUsuario.value = "docente";
        inputPassword.value = "docente123";
    } else {
        inputUsuario.value = "admin";
        inputPassword.value = "admin123";
    }
}

function mostrarPantallaLogin() {
    document.getElementById("appPrincipal").classList.add("d-none");
    document.getElementById("vistaLogin").classList.remove("d-none");
}

async function manejarLogin(e) {
    e.preventDefault();

    const usuario = document.getElementById("loginUsuario").value.trim();
    const password = document.getElementById("loginPassword").value;
    const errorEl = document.getElementById("loginError");
    errorEl.classList.add("d-none");

    let sesionValida = null;

    if (usuario === "admin" && password === "admin123") {
        sesionValida = { usuario: "admin", rol: "admin" };
    } else if (usuario === "docente" && password === "docente123") {
        sesionValida = { usuario: "docente", rol: "docente" };
    }

    if (!sesionValida) {
        errorEl.textContent = "Usuario o contraseña incorrectos.";
        errorEl.classList.remove("d-none");
        return;
    }

    sessionStorage.setItem("sesionAcademica8000", JSON.stringify(sesionValida));
    iniciarSesionUI(sesionValida);
}

function iniciarSesionUI(sesion) {
    sesionActual = sesion;

    document.getElementById("vistaLogin").classList.add("d-none");
    document.getElementById("appPrincipal").classList.remove("d-none");

    const esAdmin = sesion.rol === "admin";
    document.getElementById("saludoUsuario").textContent = esAdmin
        ? "Hola, administrador del sistema 👨‍💻"
        : "Hola, docente del sistema 👨‍🏫";

    document.getElementById("badgeRol").innerHTML = esAdmin
        ? '<i class="bi bi-shield-check me-1"></i>Rol: ADMIN'
        : '<i class="bi bi-person-badge me-1"></i>Rol: DOCENTE';

    document.querySelectorAll("[data-modulo]").forEach(link => {
        const mod = link.dataset.modulo;
        const visible = esAdmin || MODULOS_DOCENTE.includes(mod);
        link.closest(".nav-item")?.classList.toggle("d-none", !visible);
    });

    comprobarAPI();
    abrirModulo("inicio");
}

function cerrarSesion() {
    sesionActual = null;
    sessionStorage.removeItem("sesionAcademica8000");
    document.getElementById("loginError").classList.add("d-none");
    mostrarPantallaLogin();
}

async function peticion(ruta, opciones = {}) {

    const respuesta = await fetch(`${API_URL}${ruta}`, {
        ...opciones,
        headers: {
            "Content-Type": "application/json",
            ...(sesionActual ? {
                "X-User": sesionActual.usuario,
                "X-Role": sesionActual.rol
            } : {}),
            ...(opciones.headers || {})
        }
    });

    const texto = await respuesta.text();
    let datos = {};

    try {
        datos = texto ? JSON.parse(texto) : {};
    } catch {
        datos = { detail: texto };
    }

    if (!respuesta.ok) {
        throw new Error(textoError(datos.detail) || `Error HTTP ${respuesta.status}`);
    }

    return datos;
}

// FastAPI devuelve "detail" como texto o como lista de errores de validación
function textoError(detalle) {
    if (!detalle) return "";
    if (typeof detalle === "string") return detalle;
    if (Array.isArray(detalle)) {
        return detalle.map(d => {
            const campo = Array.isArray(d.loc) ? d.loc[d.loc.length - 1] : "";
            return campo ? `${campo}: ${d.msg}` : d.msg;
        }).join(" · ");
    }
    return JSON.stringify(detalle);
}

async function comprobarAPI() {

    const estado = document.getElementById("estadoApi");

    try {
        const respuesta = await fetch("/salud");
        if (!respuesta.ok) throw new Error();

        estado.innerHTML = `
            <span class="badge bg-success-subtle text-success border border-success-subtle">
                API Conectada
            </span>`;
    } catch {
        estado.innerHTML = `
            <span class="badge bg-danger-subtle text-danger border border-danger-subtle">
                Sin conexión a la API
            </span>`;
    }
}

function abrirModulo(nombre) {

    if (sesionActual?.rol === "docente" && !MODULOS_DOCENTE.includes(nombre)) {
        nombre = "inicio";
    }

    moduloActual = nombre;

    document.querySelectorAll("[data-modulo]").forEach(a => {
        a.classList.toggle("active", a.dataset.modulo === nombre);
    });

    document.getElementById("vistaInicio").classList.toggle("d-none", nombre !== "inicio");
    document.getElementById("vistaModulo").classList.toggle("d-none", nombre === "inicio");

    if (nombre === "inicio") {
        return cargarInicio();
    }

    const config = modulos[nombre];

    document.getElementById("buscar").value = "";
    document.getElementById("tituloTabla").textContent = `Lista de ${config.titulo.toLowerCase()}`;
    document.getElementById("textoNuevo").textContent =
        nombre === "matriculas" ? "Nueva matrícula" : `Nuevo ${config.singular}`;

    document.getElementById("btnNuevo").classList.toggle("d-none", Boolean(config.soloLectura));
    document.getElementById("contenedorFiltro").innerHTML = "";

    document.getElementById("encabezadoTabla").innerHTML = `
        <tr>
            ${config.columnas.map(c => `<th>${c[1]}</th>`).join("")}
            ${config.soloLectura ? "" : '<th class="text-end">ACCIONES</th>'}
        </tr>`;

    if (nombre === "reportes") {
        cargarReportes();
        return;
    }

    cargarModulo();
}

async function cargarInicio() {

    const consultas = ["estudiantes", "docentes", "asignaturas", "carreras", "periodos", "aulas", "secciones", "matriculas"];
    const etiquetas = ["Estudiantes", "Docentes", "Asignaturas", "Carreras", "Períodos", "Aulas", "Secciones", "Matrículas"];
    const iconos = ["bi-people", "bi-person-badge", "bi-journal-bookmark", "bi-mortarboard", "bi-calendar3", "bi-door-open", "bi-grid", "bi-journal-check"];

    const resultados = await Promise.all(
        consultas.map(async ruta => {
            try {
                return await peticion(`/${ruta}`);
            } catch {
                return [];
            }
        })
    );

    document.getElementById("tarjetasResumen").innerHTML =
        resultados.map((lista, i) => `
            <div class="col-12 col-sm-6 col-xl-3">
                <div class="card border-0 shadow-sm rounded-4 p-4 h-100">
                    <div class="d-flex justify-content-between align-items-center">
                        <div>
                            <p class="text-muted mb-1">${etiquetas[i]}</p>
                            <h2 class="fw-bold mb-0">${Array.isArray(lista) ? lista.length : 0}</h2>
                        </div>
                        <i class="bi ${iconos[i]} fs-1 text-primary"></i>
                    </div>
                </div>
            </div>
        `).join("");
}

async function cargarReportes() {
    const tbody = document.getElementById("tbody");

    const endpoints = ["estudiantes", "docentes", "asignaturas", "carreras", "periodos", "aulas", "secciones", "matriculas"];
    const conteos = await Promise.all(
        endpoints.map(async ep => {
            try {
                const res = await peticion(`/${ep}`);
                return Array.isArray(res) ? res.length : 0;
            } catch {
                return 0;
            }
        })
    );

    const filas = endpoints.map((ep, i) => ({
        modulo: ep.toUpperCase(),
        descripcion: `Total de registros en ${ep}`,
        total: conteos[i]
    }));

    registros = filas;
    tbody.innerHTML = filas.map(f => `
        <tr>
            <td>${escapar(f.modulo)}</td>
            <td>${escapar(f.descripcion)}</td>
            <td><strong>${escapar(f.total)}</strong></td>
        </tr>
    `).join("");

    document.getElementById("resumen").textContent =
        `Resumen generado con ${filas.length} indicadores`;
}

async function cargarModulo() {

    const config = modulos[moduloActual];

    try {

        if (moduloActual === "calificaciones") {
            // La API devuelve solo ids de matrícula; se cruzan con matrículas para mostrar nombres
            const [notas, mats] = await Promise.all([
                peticion("/calificaciones"),
                peticion("/matriculas")
            ]);
            const porId = Object.fromEntries(mats.map(m => [m.id, m]));

            registros = notas.map(n => {
                const m = porId[n.matricula_id] || {};
                return {
                    ...n,
                    id: n.matricula_id, // las acciones usan el id de la matrícula
                    estudiante_cuenta: m.estudiante_cuenta,
                    estudiante_nombre: m.estudiante_nombre,
                    asignatura_nombre: m.asignatura_nombre,
                    seccion_codigo: m.seccion_codigo
                };
            });
        } else {
            registros = await peticion(`/${config.endpoint}`);
        }

        renderizarTabla(registros);

    } catch (error) {

        document.getElementById("tbody").innerHTML = `
            <tr>
                <td colspan="${config.columnas.length + 1}" class="text-center text-danger py-4">
                    ${escapar(error.message)}
                </td>
            </tr>`;

        document.getElementById("resumen").textContent = "No fue posible cargar los registros.";
    }
}

function renderizarTabla(lista) {

    const config = modulos[moduloActual];
    const tbody = document.getElementById("tbody");
    const esAdmin = sesionActual?.rol === "admin";

    if (!lista.length) {
        tbody.innerHTML = `
            <tr>
                <td colspan="${config.columnas.length + (config.soloLectura ? 0 : 1)}" class="text-center text-muted py-4">
                    No se encontraron registros.
                </td>
            </tr>`;
        document.getElementById("resumen").textContent = `Mostrando 0 de ${registros.length} registro(s)`;
        return;
    }

    if (config.soloLectura) {
        tbody.innerHTML = lista.map(item => `
            <tr>
                ${config.columnas.map(([campo]) => `<td>${escapar(formatear(item[campo]))}</td>`).join("")}
            </tr>
        `).join("");
        document.getElementById("resumen").textContent = `Mostrando ${lista.length} de ${registros.length} registro(s)`;
        return;
    }

    tbody.innerHTML = lista.map(item => {

        const celdas = config.columnas.map(([campo]) =>
            `<td>${escapar(formatear(item[campo]))}</td>`
        ).join("");

        const botonVer = VER[moduloActual] ? `
            <button class="btn btn-sm btn-outline-secondary me-1"
                onclick="abrirVer(${item.id})" title="Ver">
                <i class="bi bi-eye"></i>
            </button>` : "";

        const botonEliminar = esAdmin ? `
            <button class="btn btn-sm btn-outline-danger"
                onclick="prepararEliminar(${item.id}, 'eliminar')" title="Eliminar">
                <i class="bi bi-trash"></i>
            </button>` : "";

        let acciones;

        if (moduloActual === "matriculas") {
            acciones = `
                ${botonVer}
                ${item.estado === "MATRICULADA" ? `
                <button class="btn btn-sm btn-outline-warning me-1"
                    onclick="cancelarMatricula(${item.id})" title="Cancelar">
                    <i class="bi bi-x-circle"></i>
                </button>` : ""}
                ${botonEliminar}`;
        } else {
            acciones = `
                ${botonVer}
                <button class="btn btn-sm btn-outline-primary me-1"
                    onclick="editarRegistro(${item.id})" title="Editar">
                    <i class="bi bi-pencil"></i>
                </button>
                ${botonEliminar}`;
        }

        return `<tr>${celdas}<td class="text-end text-nowrap">${acciones}</td></tr>`;

    }).join("");

    document.getElementById("resumen").textContent =
        `Mostrando ${lista.length} de ${registros.length} registro(s)`;
}

function aplicarFiltro() {

    const texto = document.getElementById("buscar").value.trim().toLowerCase();

    const filtrados = registros.filter(item =>
        Object.values(item).some(valor =>
            String(valor ?? "").toLowerCase().includes(texto)
        )
    );

    renderizarTabla(filtrados);
}

// ===================== OPCIÓN "VER" =====================

function crearModalVer() {
    document.body.insertAdjacentHTML("beforeend", `
        <div class="modal fade" id="modalVer" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-xl modal-dialog-scrollable">
                <div class="modal-content rounded-4 border-0 shadow">
                    <div class="modal-header bg-light">
                        <h5 class="modal-title fw-bold" id="tituloVer">Detalle</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button>
                    </div>
                    <div class="modal-body p-4" id="cuerpoVer"></div>
                    <div class="modal-footer bg-light">
                        <button type="button" class="btn btn-outline-secondary px-4" data-bs-dismiss="modal">Cerrar</button>
                    </div>
                </div>
            </div>
        </div>`);
    modalVer = new bootstrap.Modal(document.getElementById("modalVer"));
}

const textoHorario = s => `${s.dias} ${s.hora_inicio}-${s.hora_fin}`;

// Cada función devuelve: titulo, datos, resumen, subtitulo, columnas, filas
const VER = {

    estudiantes: async (e) => {
        const [mats, notas] = await Promise.all([
            peticion(`/matriculas?estudiante_id=${e.id}`),
            peticion("/calificaciones")
        ]);
        const nota = Object.fromEntries(notas.map(n => [n.matricula_id, n]));
        const actuales = mats.filter(m => m.estado === "MATRICULADA");
        const nombre = `${e.nombres} ${e.apellidos}`;

        return {
            titulo: nombre,
            datos: [["Cuenta", e.cuenta], ["Carrera", e.carrera_nombre], ["Correo", e.correo], ["Estado", e.estado]],
            resumen: actuales.length
                ? `${nombre} actualmente lleva: ${actuales.map(m => m.asignatura_nombre).join(", ")}.`
                : `${nombre} no tiene clases activas actualmente.`,
            subtitulo: "Historial de clases",
            columnas: ["Asignatura", "Sección", "Período", "Estado", "Nota final"],
            filas: mats.map(m => [
                `${m.asignatura_codigo} - ${m.asignatura_nombre}`,
                m.seccion_codigo, m.periodo_nombre, m.estado,
                nota[m.id]?.nota_final ?? "—"
            ])
        };
    },

    docentes: async (d) => {
        const secs = await peticion(`/secciones?docente_id=${d.id}`);
        const actuales = secs.filter(s => s.estado === "ABIERTA");
        const nombre = `${d.nombres} ${d.apellidos}`;

        return {
            titulo: nombre,
            datos: [["N.º empleado", d.numero_empleado], ["Especialidad", d.especialidad], ["Correo", d.correo], ["Estado", d.estado]],
            resumen: actuales.length
                ? `${nombre} actualmente está dando: ${actuales.map(s => s.asignatura_nombre).join(", ")}.`
                : `${nombre} no tiene secciones abiertas actualmente.`,
            subtitulo: "Secciones asignadas",
            columnas: ["Asignatura", "Sección", "Período", "Horario", "Aula", "Matriculados", "Estado"],
            filas: secs.map(s => [
                `${s.asignatura_codigo} - ${s.asignatura_nombre}`, s.codigo, s.periodo_nombre,
                textoHorario(s), s.aula_codigo ?? "—", `${s.matriculados}/${s.cupo_maximo}`, s.estado
            ])
        };
    },

    carreras: async (c) => {
        const todas = await peticion("/asignaturas");
        const asigs = todas.filter(a => a.carrera_id === c.id);

        return {
            titulo: c.nombre,
            datos: [["Código", c.codigo], ["Duración", `${c.duracion_anios} años`], ["Estado", formatear(c.activo)]],
            resumen: asigs.length
                ? `La carrera ${c.nombre} tiene ${asigs.length} asignatura(s) registrada(s).`
                : `La carrera ${c.nombre} aún no tiene asignaturas.`,
            subtitulo: "Asignaturas de la carrera",
            columnas: ["Código", "Nombre", "Unidades", "Requisito", "Estado"],
            filas: asigs.map(a => [a.codigo, a.nombre, a.unidades_valorativas, a.requisito_codigo ?? "—", formatear(a.activo)])
        };
    },

    asignaturas: async (a) => {
        const secs = await peticion(`/secciones?asignatura_id=${a.id}`);
        const abiertas = secs.filter(s => s.estado === "ABIERTA");

        return {
            titulo: `${a.codigo} - ${a.nombre}`,
            datos: [["Carrera", a.carrera_nombre], ["Unidades", a.unidades_valorativas], ["Requisito", a.requisito_codigo ?? "Ninguno"], ["Estado", formatear(a.activo)]],
            resumen: abiertas.length
                ? `${a.nombre} tiene ${abiertas.length} sección(es) abierta(s) actualmente.`
                : `${a.nombre} no tiene secciones abiertas actualmente.`,
            subtitulo: "Secciones de la asignatura",
            columnas: ["Sección", "Docente", "Período", "Horario", "Matriculados", "Estado"],
            filas: secs.map(s => [s.codigo, s.docente_nombre, s.periodo_nombre, textoHorario(s), `${s.matriculados}/${s.cupo_maximo}`, s.estado])
        };
    },

    secciones: async (s) => {
        const mats = await peticion(`/matriculas?seccion_id=${s.id}`);
        const activos = mats.filter(m => m.estado === "MATRICULADA");

        return {
            titulo: `${s.asignatura_nombre} · Sección ${s.codigo}`,
            datos: [["Docente", s.docente_nombre], ["Período", s.periodo_nombre], ["Horario", textoHorario(s)], ["Aula", s.aula_codigo ?? "—"]],
            resumen: `${activos.length} estudiante(s) matriculado(s) de ${s.cupo_maximo} cupos.`,
            subtitulo: "Estudiantes de la sección",
            columnas: ["Cuenta", "Estudiante", "Fecha de matrícula", "Estado"],
            filas: mats.map(m => [m.estudiante_cuenta, m.estudiante_nombre, m.fecha_matricula, m.estado])
        };
    },

    periodos: async (p) => {
        const secs = await peticion(`/secciones?periodo_id=${p.id}`);

        return {
            titulo: `Período ${p.nombre}`,
            datos: [["Inicio", p.fecha_inicio], ["Fin", p.fecha_fin], ["Estado", formatear(p.activo)]],
            resumen: `Este período tiene ${secs.length} sección(es) programada(s).`,
            subtitulo: "Secciones del período",
            columnas: ["Asignatura", "Sección", "Docente", "Horario", "Matriculados", "Estado"],
            filas: secs.map(s => [`${s.asignatura_codigo} - ${s.asignatura_nombre}`, s.codigo, s.docente_nombre, textoHorario(s), `${s.matriculados}/${s.cupo_maximo}`, s.estado])
        };
    },

    aulas: async (a) => {
        const todas = await peticion("/secciones");
        const secs = todas.filter(s => s.aula_id === a.id);

        return {
            titulo: `Aula ${a.codigo}`,
            datos: [["Edificio", a.edificio], ["Capacidad", a.capacidad], ["Estado", formatear(a.activo)]],
            resumen: secs.length
                ? `El aula ${a.codigo} se usa en ${secs.length} sección(es).`
                : `El aula ${a.codigo} no está asignada a ninguna sección.`,
            subtitulo: "Secciones que usan el aula",
            columnas: ["Asignatura", "Sección", "Docente", "Horario", "Período", "Estado"],
            filas: secs.map(s => [`${s.asignatura_codigo} - ${s.asignatura_nombre}`, s.codigo, s.docente_nombre, textoHorario(s), s.periodo_nombre, s.estado])
        };
    },

    // Ficha de una matrícula: sección, docente, horario y calificación si ya existe
    matriculas: async (m) => {
        const [secs, notas] = await Promise.all([
            peticion("/secciones"),
            peticion("/calificaciones")
        ]);
        const sec = secs.find(s => s.id === m.seccion_id) || {};
        const nota = notas.find(n => n.matricula_id === m.id);

        const estadoTexto = {
            MATRICULADA: "está matriculado(a) actualmente en",
            CANCELADA: "canceló su matrícula en",
            APROBADA: "aprobó",
            REPROBADA: "reprobó"
        }[m.estado] || "tiene matrícula en";

        return {
            titulo: `${m.estudiante_nombre} · ${m.asignatura_nombre}`,
            datos: [
                ["Cuenta", m.estudiante_cuenta],
                ["Sección", m.seccion_codigo],
                ["Docente", sec.docente_nombre ?? "—"],
                ["Horario", sec.dias ? textoHorario(sec) : "—"],
                ["Aula", sec.aula_codigo ?? "—"],
                ["Período", m.periodo_nombre],
                ["Fecha de matrícula", m.fecha_matricula],
                ["Estado", m.estado]
            ],
            resumen: `${m.estudiante_nombre} ${estadoTexto} ${m.asignatura_nombre}` +
                (nota ? ` (nota final: ${nota.nota_final}, ${nota.resultado}).` : ". Aún no tiene calificación registrada."),
            subtitulo: "Calificación registrada",
            columnas: ["Primer parcial", "Segundo parcial", "Tercer parcial", "Nota final", "Resultado"],
            filas: nota ? [[nota.primer_parcial, nota.segundo_parcial, nota.tercer_parcial, nota.nota_final, nota.resultado]] : []
        };
    },

    // Ficha de una calificación (el id de la fila es el de la matrícula)
    calificaciones: async (c) => {
             const todas = await peticion("/matriculas");
        const m = todas.find(x => x.id === c.id) || {};

        return {
            titulo: `${c.estudiante_nombre ?? "Estudiante"} · ${c.asignatura_nombre ?? "Asignatura"}`,
            datos: [
                ["Cuenta", c.estudiante_cuenta],
                ["Sección", c.seccion_codigo],
                ["Período", m.periodo_nombre ?? "—"],
                ["Observación", c.observacion || "Sin observación"]
            ],
            resumen: `${c.estudiante_nombre ?? "El estudiante"} obtuvo una nota final de ${c.nota_final} en ${c.asignatura_nombre ?? "la asignatura"}: ${c.resultado}.`,
            subtitulo: "Detalle de notas",
            columnas: ["Evaluación", "Nota"],
            filas: [
                ["Primer parcial", c.primer_parcial],
                ["Segundo parcial", c.segundo_parcial],
                ["Tercer parcial", c.tercer_parcial],
                ["Nota final", c.nota_final],
                ["Resultado", c.resultado]
            ]
        };
    }
};

async function abrirVer(id) {

    const item = registros.find(x => x.id === id);
    const generar = VER[moduloActual];
    if (!item || !generar) return;

    if (!modalVer) {
        mostrarAviso("Bootstrap no cargó; no se puede abrir el detalle.", "danger");
        return;
    }

    document.getElementById("tituloVer").textContent = "Cargando...";
    document.getElementById("cuerpoVer").innerHTML =
        '<div class="text-center text-muted py-5">Cargando información...</div>';
    modalVer.show();

    try {
        const v = await generar(item);

        document.getElementById("tituloVer").textContent = v.titulo;
        document.getElementById("cuerpoVer").innerHTML = `
            <div class="row g-3 mb-3">
                ${v.datos.map(([k, val]) => `
                    <div class="col-6 col-md-3">
                        <div class="small text-muted fw-bold">${escapar(k)}</div>
                        <div>${escapar(formatear(val))}</div>
                    </div>`).join("")}
            </div>

            <div class="alert alert-primary fw-semibold">${escapar(v.resumen)}</div>

            <h6 class="fw-bold mt-4 mb-2">${escapar(v.subtitulo)}</h6>
            <div class="table-responsive">
                <table class="table table-sm table-hover align-middle mb-0">
                    <thead class="table-light small text-muted">
                        <tr>${v.columnas.map(c => `<th>${escapar(c)}</th>`).join("")}</tr>
                    </thead>
                    <tbody>
                        ${v.filas.length
                            ? v.filas.map(f => `<tr>${f.map(c => `<td>${escapar(formatear(c))}</td>`).join("")}</tr>`).join("")
                            : `<tr><td colspan="${v.columnas.length}" class="text-center text-muted py-3">Sin registros.</td></tr>`}
                    </tbody>
                </table>
            </div>`;
    } catch (error) {
        document.getElementById("tituloVer").textContent = "Error";
        document.getElementById("cuerpoVer").innerHTML =
            `<div class="alert alert-danger mb-0">${escapar(error.message)}</div>`;
    }
}

// ===================== FORMULARIOS =====================

async function nuevoRegistro() {

    if (!modalRegistro) {
        mostrarAviso("Bootstrap no cargó; no se puede abrir el formulario.", "danger");
        return;
    }

    document.getElementById("formRegistro").reset();
    document.getElementById("formRegistro").removeAttribute("data-id");
    document.getElementById("tituloModal").textContent = `Nuevo ${modulos[moduloActual].singular}`;
    document.getElementById("errorForm").classList.add("d-none");

    await construirCampos({});
    modalRegistro.show();
}

async function editarRegistro(id) {

    const item = registros.find(x => x.id === id);
    if (!item || !modalRegistro) return;

    document.getElementById("formRegistro").setAttribute("data-id", id);
    document.getElementById("tituloModal").textContent = `Editar ${modulos[moduloActual].singular}`;
    document.getElementById("errorForm").classList.add("d-none");

    await construirCampos(item, true);
    modalRegistro.show();
}

async function construirCampos(item, editando = false) {

    const config = modulos[moduloActual];
    const contenedor = document.getElementById("camposFormulario");

    contenedor.innerHTML = "";

    for (const campo of config.campos) {

        let valor = item[campo.id] ?? "";

        if (campo.id === "activo") {
            valor = String(item.activo ?? true);
        }

        let control = "";

        if (campo.type === "select") {

            let opciones = campo.options || [];
            let avisoError = "";

            if (campo.source) {

                try {

                    let datos = campo.source === "seccionesDisponibles"
                        ? await peticion("/secciones/disponibles")
                        : await peticion(`/${campo.source}`);

                    // No se puede calificar una matrícula cancelada
                    if (campo.source === "matriculas") {
                        datos = datos.filter(m => m.estado !== "CANCELADA");
                    }

                    opciones = datos.map(x => ({
                        value: x.id,
                        label: etiquetaOpcion(campo.source, x)
                    }));

                } catch (error) {
                    avisoError = `<div class="form-text text-danger">
                        No se pudieron cargar las opciones: ${escapar(error.message)}</div>`;
                }
            }

            const normalizadas = opciones.map(x =>
                typeof x === "string" ? { value: x, label: x } : x
            );

            const bloqueado = editando && campo.id === "matricula_id";

            control = `
                <select class="form-select" id="campo_${campo.id}"
                    ${campo.required ? "required" : ""} ${bloqueado ? "disabled" : ""}>
                    ${!campo.required || campo.optional ? '<option value="">Sin seleccionar</option>' : '<option value="">Seleccione...</option>'}
                    ${normalizadas.map(o => `
                        <option value="${escapar(o.value)}"
                            ${String(o.value) === String(valor) ? "selected" : ""}>
                            ${escapar(o.label)}
                        </option>
                    `).join("")}
                </select>${avisoError}`;

        } else {

            control = `
                <input
                    class="form-control"
                    id="campo_${campo.id}"
                    type="${campo.type || "text"}"
                    value="${escapar(valor)}"
                    ${campo.required ? "required" : ""}
                    ${campo.min !== undefined ? `min="${campo.min}"` : ""}
                    ${campo.max !== undefined ? `max="${campo.max}"` : ""}
                    ${campo.step ? `step="${campo.step}"` : ""}
                >`;
        }

        contenedor.insertAdjacentHTML("beforeend", `
            <div class="col-md-6">
                <label class="form-label fw-bold small text-muted" for="campo_${campo.id}">
                    ${campo.label}${campo.required ? " *" : ""}
                </label>
                ${control}
            </div>
        `);
    }
}

function etiquetaOpcion(origen, item) {

    if (origen === "carreras" || origen === "asignaturas") {
        return `${item.codigo} - ${item.nombre}`;
    }
    if (origen === "docentes") {
        return `${item.numero_empleado} - ${item.nombres} ${item.apellidos}`;
    }
    if (origen === "estudiantes") {
        return `${item.cuenta} - ${item.nombres} ${item.apellidos}`;
    }
    if (origen === "periodos") {
        return item.nombre;
    }
    if (origen === "aulas") {
        return `${item.codigo} - ${item.edificio}`;
    }
    if (origen === "seccionesDisponibles") {
        return `${item.codigo} - ${item.asignatura_nombre} (${item.cupos_disponibles} cupos)`;
    }
    if (origen === "matriculas") {
        return `${item.estudiante_cuenta || item.id} - ${item.estudiante_nombre || ""} (${item.asignatura_codigo || ""} ${item.seccion_codigo || ""})`;
    }

    return item.nombre || item.codigo || item.id;
}

async function guardarRegistro(e) {

    e.preventDefault();

    const config = modulos[moduloActual];
    const form = document.getElementById("formRegistro");
    const id = form.dataset.id;
    const body = {};

    for (const campo of config.campos) {

        const elemento = document.getElementById(`campo_${campo.id}`);
        if (!elemento) continue;

        let valor = elemento.value;

        if (valor === "" && campo.optional) {
            valor = null;
        } else if (valor !== "" && (campo.type === "number" || campo.id.endsWith("_id"))) {
            valor = Number(valor);
        }

        if (campo.id === "activo") {
            valor = valor === "true";
        }

        body[campo.id] = valor;
    }

    const error = document.getElementById("errorForm");
    error.classList.add("d-none");

    let ruta, metodo;

    if (moduloActual === "calificaciones") {
        const matriculaId = id || body.matricula_id;
        if (!matriculaId) {
            error.textContent = "Seleccione una matrícula.";
            error.classList.remove("d-none");
            return;
        }
        delete body.matricula_id;
        ruta = `/calificaciones/matricula/${matriculaId}`;
        metodo = "PUT";
    } else {
        ruta = id ? `/${config.endpoint}/${id}` : `/${config.endpoint}`;
        metodo = id ? "PUT" : "POST";
    }

    try {

        await peticion(ruta, { method: metodo, body: JSON.stringify(body) });

        modalRegistro.hide();
        mostrarAviso("Registro guardado correctamente.");
        cargarModulo();

    } catch (err) {

        error.textContent = err.message;
        error.classList.remove("d-none");
    }
}

function prepararEliminar(id, accion) {

    if (!modalEliminar) {
        if (confirm("¿Confirmar esta acción?")) {
            idPendiente = id;
            accionPendiente = accion;
            confirmarAccion();
        }
        return;
    }

    idPendiente = id;
    accionPendiente = accion;

    const item = registros.find(x => x.id === id);

    document.getElementById("textoEliminar").textContent =
        accion === "cancelar"
            ? `¿Deseas cancelar la matrícula de ${item?.estudiante_nombre || "este estudiante"}?`
            : "¿Deseas eliminar este registro? Esta acción puede estar restringida si existen registros relacionados.";

    modalEliminar.show();
}

function cancelarMatricula(id) {
    prepararEliminar(id, "cancelar");
}

async function confirmarAccion() {

    if (!idPendiente) return;

    try {

        if (accionPendiente === "cancelar") {

            await peticion(`/matriculas/${idPendiente}/cancelar`, { method: "PATCH" });
            mostrarAviso("Matrícula cancelada correctamente.", "warning");

        } else {

            const ruta = moduloActual === "calificaciones"
                ? `/calificaciones/matricula/${idPendiente}`
                : `/${modulos[moduloActual].endpoint}/${idPendiente}`;

            await peticion(ruta, { method: "DELETE" });
            mostrarAviso("Registro eliminado correctamente.", "warning");
        }

        modalEliminar?.hide();
        idPendiente = null;
        cargarModulo();

    } catch (error) {

        modalEliminar?.hide();
        mostrarAviso(error.message, "danger");
    }
}

function formatear(valor) {

    if (valor === true) return "ACTIVO";
    if (valor === false) return "INACTIVO";

    return valor ?? "—";
}

function escapar(valor) {

    return String(valor ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

function mostrarAviso(mensaje, tipo = "success") {

    if (typeof bootstrap === "undefined") {
        alert(mensaje);
        return;
    }

    const contenedor = document.getElementById("avisos");
    const id = "toast-" + Date.now();

    const clase = tipo === "success"
        ? "bg-success text-white"
        : tipo === "warning"
            ? "bg-warning text-dark"
            : "bg-danger text-white";

    contenedor.insertAdjacentHTML("beforeend", `
        <div id="${id}" class="toast ${clase} border-0 mb-2 shadow" role="alert">
            <div class="d-flex">
                <div class="toast-body">${escapar(mensaje)}</div>
                <button type="button"
                    class="btn-close ${tipo === "warning" ? "" : "btn-close-white"} me-2 m-auto"
                    data-bs-dismiss="toast">
                </button>
            </div>
        </div>
    `);

    const elemento = document.getElementById(id);
    const toast = new bootstrap.Toast(elemento, { delay: 3500 });

    toast.show();
    elemento.addEventListener("hidden.bs.toast", () => elemento.remove());
}