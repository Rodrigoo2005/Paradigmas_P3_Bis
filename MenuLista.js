const prompt = require("prompt-sync")();

const { mostrarListaTareas } = require("./Listar_Editar");
const { agregarUnaTarea } = require("./agregarTarea");
const { cargarTareasDesdeArchivo, guardarTareasEnArchivo } = require("./persistenciaTareas");

let ListaTareas = [];

const guardarLista = async function() {
    await guardarTareasEnArchivo(ListaTareas);
};

// ==============================
// MENU PRINCIPAL
// ==============================
const menuPrincipal = async function() {
    ListaTareas = await cargarTareasDesdeArchivo();

    let opcion;
    do {
        console.log("¡Bienvenido! 😃");
        console.log("¿Que desea hacer?:");
        console.log("  [1] Ver mis tareas 📝👀");
        console.log("  [2] Buscar una tarea 🔍");
        console.log("  [3] Agregar una tarea 📚");
        console.log("  [0] Salir");
        opcion = Number(prompt(">"));

        console.clear();

        switch (opcion) {
            case 1:
                await VerMisTareas();
                break;
            case 2:
                await BuscarUnaTarea();
                break;
            case 3:
                agregarUnaTarea(ListaTareas);
                await guardarLista();
                break;
            case 0:
                await guardarLista();
                console.log("Saliendo...");
                break;
            default:
                console.log("Ingrese una opcion valida ❌");
                break;
        }
    } while (opcion !== 0);
};

// ==============================
// VER MIS TAREAS
// ==============================
const VerMisTareas = async function() {
    let opcion;
    do {
        console.log("VER MIS TAREAS 📝👀");
        console.log("¿Que tareas desea ver?:");
        console.log("  [1] Todas");
        console.log("  [2] Pendientes");
        console.log("  [3] En curso");
        console.log("  [4] Terminada");
        console.log("  [0] Volver");
        opcion = Number(prompt(">"));

        console.clear();
        switch (opcion) {
            case 1:
                console.log("TODAS LAS TAREAS:");
                await mostrarTipoTarea("Todas");
                break;
            case 2:
                console.log("TAREAS PENDIENTES:");
                await mostrarTipoTarea("Pendiente");
                break;
            case 3:
                console.log("TAREAS EN CURSO:");
                await mostrarTipoTarea("En curso");
                break;
            case 4:
                console.log("TAREAS TERMINADAS:");
                await mostrarTipoTarea("Terminada");
                break;
            case 0:
                break;
            default:
                console.log("Ingrese una opcion valida ❌");
                break;
        }

    } while (opcion !== 0);
};

// ==============================
// FILTRAR TAREAS POR ESTADO
// ==============================
const mostrarTipoTarea = async function(condicion) {
    let tipoTarea = [];

    for (let contador = 0; contador < ListaTareas.length; contador++) {
        if (condicion === "Todas" || ListaTareas[contador].estado === condicion) {
            tipoTarea.push(ListaTareas[contador]);
        }
    }

    await mostrarListaTareas(tipoTarea, guardarLista);
};

// ==============================
// BUSCAR UNA TAREA
// ==============================
const BuscarUnaTarea = async function() {
    console.log("BUSCAR UNA TAREA 🔍");
    console.log("Ingrese una palabra clave para buscar en el titulo:");
    let clave = prompt(">");
    console.clear();

    let resultados = [];

    for (let contador = 0; contador < ListaTareas.length; contador++) {
        if (ListaTareas[contador].titulo.toLowerCase().includes(clave.toLowerCase())) {
            resultados.push(ListaTareas[contador]);
        }
    }

    if (resultados.length === 0) {
        console.log("No se encontraron tareas con esa palabra clave ❓");
        return;
    }

    console.log("RESULTADOS DE LA BUSQUEDA:");
    await mostrarListaTareas(resultados, guardarLista);
};

// ==============================
// EJECUTAR MENU PRINCIPAL
// ==============================
menuPrincipal();