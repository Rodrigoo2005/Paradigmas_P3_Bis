// FUNCION CONSTRUCTORA
// Acepta un titulo (string) o un objeto de configuracion inicial al cargar desde JSON
function Tarea(titulo, opciones = {}) {
    this.titulo = titulo;
    this.descripcion = opciones.descripcion !== undefined ? opciones.descripcion : "---";
    this.estado = opciones.estado || "Pendiente"; // Pendiente, En curso, Terminada, Cancelada
    this.dificultad = opciones.dificultad || "Facil"; // Facil, Medio, Dificil
    this.vencimiento = opciones.vencimiento !== undefined ? opciones.vencimiento : "Sin vencimiento";
    this.creacion = opciones.creacion || new Date(Date.now()).toISOString();
    this.ultimaEdicion = opciones.ultimaEdicion !== undefined ? opciones.ultimaEdicion : null;
}

// METODOS ASIGNADOS AL PROTOTIPO
Tarea.prototype.cambiarTitulo = function(nuevoTitulo) {
    this.titulo = nuevoTitulo;
    this.actualizarEdicion();
};

Tarea.prototype.cambiarDescripcion = function(nuevaDescripcion) {
    this.descripcion = nuevaDescripcion;
    this.actualizarEdicion();
};

Tarea.prototype.cambiarEstado = function(nuevoEstado) {
    this.estado = nuevoEstado;
    this.actualizarEdicion();
};

Tarea.prototype.cambiarDificultad = function(nuevaDificultad) {
    this.dificultad = nuevaDificultad;
    this.actualizarEdicion();
};

Tarea.prototype.cambiarVencimiento = function(nuevoVencimiento) {
    this.vencimiento = nuevoVencimiento;
    this.actualizarEdicion();
};

Tarea.prototype.actualizarEdicion = function() {
    this.ultimaEdicion = new Date(Date.now()).toISOString();
};

Tarea.prototype.mostrarTarea = function() {
    console.log("📒 " + this.titulo);
    console.log("   Descripcion: " + (this.descripcion !== null ? this.descripcion : "---"));
    console.log("   Estado: " + this.estado);

    process.stdout.write("   Dificultad: ");
    switch (this.dificultad) {
        case "Facil":
            console.log("🟩⬜⬜");
            break;
        case "Medio":
            console.log("🟨🟨⬜");
            break;
        case "Dificil":
            console.log("🟥🟥🟥");
            break;
        default:
            console.log("⬜⬜⬜");
            break;
    }
    console.log("   Fecha de vencimiento: " + (this.vencimiento !== null ? this.vencimiento : "Sin vencimiento"));
    console.log("   Fecha de creacion: " + this.creacion);
    console.log("   Fecha de ultima modificacion: " + (this.ultimaEdicion !== null ? this.ultimaEdicion : "Sin ediciones"));
};

module.exports = Tarea;