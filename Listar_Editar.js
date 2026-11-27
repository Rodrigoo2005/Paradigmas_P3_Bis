const prompt = require("prompt-sync")();

// ==============================
// MOSTRAR UN LISTADO DE TAREAS
// ==============================
const mostrarListaTareas = async function(lista, onGuardar) {
    if (lista.length === 0) {
        console.log("No hay tareas para mostrar ❓");
        return;
    }

    let indiceTarea;
    do {
        for (let contador = 0; contador < lista.length; contador++) {
            console.log("   [" + (contador + 1) + "] " + lista[contador].titulo);
        }

        console.log("\nIngrese el numero de una tarea para ver sus detalles (0 para volver)");
        indiceTarea = Number(prompt(">"));
        console.clear();

        if (indiceTarea === 0) {
            return;
        } else if (lista[indiceTarea - 1] === undefined) {
            console.log("Ingrese una opcion valida ❌");
        } else {
            await mostrarDetallesTarea(lista[indiceTarea - 1], onGuardar);
        }
    } while (lista[indiceTarea - 1] === undefined);
};

// ==============================
// DETALLES DE TAREA
// ==============================
const mostrarDetallesTarea = async function(tarea, onGuardar) {
    let opcion;
    do {
        tarea.mostrarTarea();
        console.log("[E] Editar [0] Volver");
        opcion = prompt(">");

        console.clear();

        if (opcion !== "E" && opcion !== "e" && opcion !== "0") {
            console.log("Ingrese una opcion valida ❌");
        }
    } while (opcion !== "E" && opcion !== "e" && opcion !== "0");

    if (opcion === "E" || opcion === "e") {
        await editarTarea(tarea, onGuardar);
    }
};

// ==============================
// EDITAR TAREA
// ==============================
const editarTarea = async function(tarea, onGuardar) {
    let opcion;
    let huboCambios = false;

    do {
        console.log("EDITAR TAREA ✏️");
        console.log("   [1] Titulo: " + tarea.titulo);
        console.log("   [2] Descripcion: " + (tarea.descripcion !== null ? tarea.descripcion : "---"));
        console.log("   [3] Estado: " + tarea.estado);
        console.log("   [4] Dificultad: " + tarea.dificultad);
        console.log("   [5] Fecha de vencimiento: " + (tarea.vencimiento !== null ? tarea.vencimiento : "Sin vencimiento"));
        console.log("       Fecha de creacion: " + tarea.creacion);
        console.log("       Fecha de ultima modificacion: " + (tarea.ultimaEdicion !== null ? tarea.ultimaEdicion : "Sin ediciones"));
        opcion = Number(prompt("Ingrese el dato que desea modificar (0 para volver): "));

        console.clear();
        switch (opcion) {
            case 1:
                let nuevoTitulo;
                do {
                    console.log("Titulo actual: " + tarea.titulo);
                    console.log("Ingrese nuevo titulo (Enter para cancelar): ");
                    nuevoTitulo = prompt(">");
                    console.clear();

                    nuevoTitulo = nuevoTitulo.trim();

                    if (nuevoTitulo.length > 100) {
                        console.log("El titulo no puede superar los 100 caracteres ❌");
                    }
                } while (nuevoTitulo.length > 100);

                if (nuevoTitulo !== "") {
                    tarea.cambiarTitulo(nuevoTitulo);
                    huboCambios = true;
                    console.log("El titulo se modifico satisfactoriamente ✅");
                }
                break;
            case 2:
                let nuevaDescripcion;
                do {
                    console.log("Descripcion actual: " + (tarea.descripcion !== null ? tarea.descripcion : "---"));
                    console.log("Ingrese nueva descripcion (Enter para dejar null): ");
                    nuevaDescripcion = prompt(">");
                    console.clear();

                    nuevaDescripcion = nuevaDescripcion.trim();

                    if (nuevaDescripcion.length > 500) {
                        console.log("La descripcion no puede superar los 500 caracteres ❌");
                    }
                } while (nuevaDescripcion.length > 500);

                if (nuevaDescripcion !== "") {
                    tarea.cambiarDescripcion(nuevaDescripcion);
                } else {
                    tarea.cambiarDescripcion(null);
                }
                huboCambios = true;
                console.log("La descripcion se modifico satisfactoriamente ✅");
                break;
            case 3:
                let nuevoEstado;

                do {
                    console.log("Estado actual: " + tarea.estado);
                    console.log("   [1] Pendiente\n   [2] En curso\n   [3] Terminada\n   [4] Cancelada\n   [0] Cancelar");
                    nuevoEstado = Number(prompt(">"));
                    console.clear();
                    switch (nuevoEstado) {
                        case 1:
                            tarea.cambiarEstado("Pendiente");
                            huboCambios = true;
                            console.log("El estado se modifico satisfactoriamente ✅");
                            break;
                        case 2:
                            tarea.cambiarEstado("En curso");
                            huboCambios = true;
                            console.log("El estado se modifico satisfactoriamente ✅");
                            break;
                        case 3:
                            tarea.cambiarEstado("Terminada");
                            huboCambios = true;
                            console.log("El estado se modifico satisfactoriamente ✅");
                            break;
                        case 4:
                            tarea.cambiarEstado("Cancelada");
                            huboCambios = true;
                            console.log("El estado se modifico satisfactoriamente ✅");
                            break;
                        case 0:
                            break;
                        default:
                            console.log("Ingrese una opcion valida ❌");
                    }
                } while (nuevoEstado !== 1 && nuevoEstado !== 2 && nuevoEstado !== 3 && nuevoEstado !== 4 && nuevoEstado !== 0 || isNaN(nuevoEstado));
                break;
            case 4:
                let nuevaDificultad;

                do {
                    console.log("Dificultad actual: " + tarea.dificultad);
                    console.log("   [1] Facil\n   [2] Medio\n   [3] Dificil\n   [0] Cancelar");
                    nuevaDificultad = Number(prompt(">"));
                    console.clear();
                    switch (nuevaDificultad) {
                        case 1:
                            tarea.cambiarDificultad("Facil");
                            huboCambios = true;
                            console.log("La dificultad se modifico satisfactoriamente ✅");
                            break;
                        case 2:
                            tarea.cambiarDificultad("Medio");
                            huboCambios = true;
                            console.log("La dificultad se modifico satisfactoriamente ✅");
                            break;
                        case 3:
                            tarea.cambiarDificultad("Dificil");
                            huboCambios = true;
                            console.log("La dificultad se modifico satisfactoriamente ✅");
                            break;
                        case 0:
                            break;
                        default:
                            console.log("Ingrese una opcion valida ❌");
                    }
                } while (nuevaDificultad !== 1 && nuevaDificultad !== 2 && nuevaDificultad !== 3 && nuevaDificultad !== 0 || isNaN(nuevaDificultad));
                break;
            case 5:
                let nuevoVencimiento;

                console.log("Fecha de vencimiento actual: " + (tarea.vencimiento !== null ? tarea.vencimiento : "Sin vencimiento"));
                console.log("Ingrese nueva fecha de vencimiento (Enter para dejar null): ");
                nuevoVencimiento = prompt(">");
                console.clear();

                nuevoVencimiento = nuevoVencimiento.trim();

                if (nuevoVencimiento !== "") {
                    tarea.cambiarVencimiento(nuevoVencimiento);
                } else {
                    tarea.cambiarVencimiento(null);
                }
                huboCambios = true;
                console.log("La fecha de vencimiento se modifico satisfactoriamente ✅");
                break;
            case 0:
                break;
            default:
                console.log("Ingrese una opcion valida ❌");
                break;
        }
    } while (opcion !== 0);

    if (huboCambios && typeof onGuardar === "function") {
        await onGuardar();
    }
};

module.exports = {
    mostrarListaTareas
};