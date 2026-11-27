const fs = require("fs/promises");
const path = require("path");
const Tarea = require("./Tarea");

const RUTA_TASKS = path.join(__dirname, "tasks.json");

// Tablas de mapeo entre el formato de tasks.json y el modelo en memoria
const ESTADO_JSON_A_APP = {
    "PENDING": "Pendiente",
    "IN-PROGRESS": "En curso",
    "FINISHED": "Terminada",
    "CANCELED": "Cancelada"
};

const ESTADO_APP_A_JSON = {
    "Pendiente": "PENDING",
    "En curso": "IN-PROGRESS",
    "Terminada": "FINISHED",
    "Cancelada": "CANCELED"
};

const DIFICULTAD_JSON_A_APP = {
    1: "Facil",
    2: "Medio",
    3: "Dificil"
};

const DIFICULTAD_APP_A_JSON = {
    "Facil": 1,
    "Medio": 2,
    "Dificil": 3
};

// Verifica que un valor sea una fecha valida (ISO o parseable por Date)
function esFechaValida(valor) {
    if (typeof valor !== "string" || valor.trim() === "") {
        return false;
    }
    const timestamp = Date.parse(valor);
    return !isNaN(timestamp);
}

// Valida un objeto plano de tarea proveniente de tasks.json
function validarTareaJSON(item, indice) {
    if (typeof item !== "object" || item === null || Array.isArray(item)) {
        throw new Error("Elemento en posicion " + indice + " no es un objeto valido.");
    }

    // Campo obligatorio: titulo
    if (typeof item.titulo !== "string" || item.titulo.trim() === "") {
        throw new Error("Tarea en posicion " + indice + ": 'titulo' es obligatorio y debe ser un string no vacio.");
    }

    // Campo opcional: descripcion (string o null)
    if (item.descripcion !== null && typeof item.descripcion !== "string") {
        throw new Error("Tarea '" + item.titulo + "': 'descripcion' debe ser string o null.");
    }

    // Campo obligatorio: estado valido
    if (!ESTADO_JSON_A_APP[item.estado]) {
        throw new Error("Tarea '" + item.titulo + "': 'estado' invalido (" + item.estado + ").");
    }

    // Campo obligatorio: creacion (fecha valida)
    if (!esFechaValida(item.creacion)) {
        throw new Error("Tarea '" + item.titulo + "': 'creacion' debe ser una fecha valida.");
    }

    // Campo opcional: ultimaEdicion (fecha valida o null)
    if (item.ultimaEdicion !== null && !esFechaValida(item.ultimaEdicion)) {
        throw new Error("Tarea '" + item.titulo + "': 'ultimaEdicion' debe ser una fecha valida o null.");
    }

    // Campo opcional: vencimiento (fecha valida o null)
    if (item.vencimiento !== null && !esFechaValida(item.vencimiento)) {
        throw new Error("Tarea '" + item.titulo + "': 'vencimiento' debe ser una fecha valida o null.");
    }

    // Campo obligatorio: dificultad (1, 2 o 3)
    if (!DIFICULTAD_JSON_A_APP[item.dificultad]) {
        throw new Error("Tarea '" + item.titulo + "': 'dificultad' debe ser 1, 2 o 3.");
    }
}

// Convierte un objeto validado del JSON en una instancia de Tarea
function hidratarTarea(item) {
    return new Tarea(item.titulo.trim(), {
        descripcion: item.descripcion,
        estado: ESTADO_JSON_A_APP[item.estado],
        dificultad: DIFICULTAD_JSON_A_APP[item.dificultad],
        vencimiento: item.vencimiento,
        creacion: item.creacion,
        ultimaEdicion: item.ultimaEdicion
    });
}

// Convierte una instancia de Tarea al formato exacto de tasks.json
function serializarTarea(tarea) {
    let descripcionJSON = null;
    if (typeof tarea.descripcion === "string" && tarea.descripcion.trim() !== "" && tarea.descripcion !== "---") {
        descripcionJSON = tarea.descripcion;
    }

    let vencimientoJSON = null;
    if (typeof tarea.vencimiento === "string" && tarea.vencimiento.trim() !== "" && tarea.vencimiento !== "Sin vencimiento") {
        vencimientoJSON = tarea.vencimiento;
    }

    let ultimaEdicionJSON = null;
    if (typeof tarea.ultimaEdicion === "string" && tarea.ultimaEdicion.trim() !== "") {
        ultimaEdicionJSON = tarea.ultimaEdicion;
    }

    let creacionJSON = esFechaValida(tarea.creacion) ? tarea.creacion : new Date().toISOString();

    return {
        titulo: tarea.titulo,
        descripcion: descripcionJSON,
        estado: ESTADO_APP_A_JSON[tarea.estado] || "PENDING",
        creacion: creacionJSON,
        ultimaEdicion: ultimaEdicionJSON,
        vencimiento: vencimientoJSON,
        dificultad: DIFICULTAD_APP_A_JSON[tarea.dificultad] || 1
    };
}

// Lee y valida tasks.json de forma asincrona
async function cargarTareasDesdeArchivo() {
    try {
        const contenido = await fs.readFile(RUTA_TASKS, "utf-8");
        const datosParseados = JSON.parse(contenido);

        if (!Array.isArray(datosParseados)) {
            throw new Error("El contenido de tasks.json debe ser un arreglo JSON.");
        }

        const tareasCargadas = [];
        for (let i = 0; i < datosParseados.length; i++) {
            validarTareaJSON(datosParseados[i], i);
            tareasCargadas.push(hidratarTarea(datosParseados[i]));
        }

        console.log("Archivo tasks.json cargado correctamente. Total de tareas: " + tareasCargadas.length + " ✅");
        return tareasCargadas;
    } catch (error) {
        if (error.code === "ENOENT") {
            console.log("Aviso: No se encontro tasks.json. Se iniciara con una lista vacia ⚠️");
            return [];
        }
        if (error instanceof SyntaxError) {
            console.log("Error: El archivo tasks.json tiene un formato JSON invalido (" + error.message + ") ❌");
            return [];
        }
        console.log("Error al cargar o validar tasks.json: " + error.message + " ❌");
        return [];
    }
}

// Guarda la lista de tareas en tasks.json manteniendo su estructura
async function guardarTareasEnArchivo(listaTareas) {
    try {
        const datosSerializados = [];
        for (let i = 0; i < listaTareas.length; i++) {
            datosSerializados.push(serializarTarea(listaTareas[i]));
        }
        const jsonFormateado = JSON.stringify(datosSerializados, null, 2) + "\n";
        await fs.writeFile(RUTA_TASKS, jsonFormateado, "utf-8");
        console.log("Cambios guardados en tasks.json (" + datosSerializados.length + " tareas) 💾");
    } catch (error) {
        console.log("Error al guardar en tasks.json: " + error.message + " ❌");
    }
}

module.exports = {
    cargarTareasDesdeArchivo,
    guardarTareasEnArchivo
};