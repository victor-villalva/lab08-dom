// Clase Mantenimiento
class Mantenimiento {
  constructor(placa, kilometraje, tipo) {
    this.placa = placa;
    this.kilometraje = kilometraje;
    this.tipo = tipo;
  }

  descripcion() {
    return this.placa + " - " + this.kilometraje + " km - " + this.tipo;
  }
}

// Arreglo para guardar los mantenimientos
const mantenimientos = [];

// Guardar el último registro eliminado
let ultimoEliminado = null;

// Seleccionar elementos del HTML
const formulario = document.querySelector("#formulario");
const placa = document.querySelector("#placa");
const kilometraje = document.querySelector("#kilometraje");
const tipo = document.querySelector("#tipo");
const lista = document.querySelector("#lista");
const mensaje = document.querySelector("#mensaje");

// Mostrar mensajes en pantalla
function mostrarMensaje(texto, clase) {
  mensaje.textContent = texto;
  mensaje.className = "mensaje " + clase;
}

// Evento para registrar un mantenimiento
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const placaIngresada = placa.value.trim().toUpperCase();
  const kilometrajeIngresado = Number(kilometraje.value);

  // Validar formato de placa
  const formatoPlaca = /^[A-Z]{3}-?\d{3}$/;

  if (!formatoPlaca.test(placaIngresada)) {
    mostrarMensaje("Ingresa una placa válida. Ejemplo: ABC123.", "error");
    placa.focus();
    return;
  }

  // Validar kilometraje
  if (!Number.isFinite(kilometrajeIngresado) || kilometrajeIngresado <= 0) {
    mostrarMensaje("El kilometraje debe ser mayor que cero.", "error");
    kilometraje.focus();
    return;
  }

  const mantenimiento = new Mantenimiento(
    placaIngresada,
    kilometrajeIngresado,
    tipo.value
  );

  mantenimientos.push(mantenimiento);

  mostrarMantenimientos();
  formulario.reset();

  ultimoEliminado = null;
  mostrarMensaje("¡Mantenimiento registrado correctamente!", "exito");
});

// Mostrar los mantenimientos en la página
function mostrarMantenimientos() {
  lista.innerHTML = "";

  if (mantenimientos.length === 0) {
    const elemento = document.createElement("li");
    elemento.textContent = "Todavía no hay mantenimientos registrados.";
    lista.appendChild(elemento);
    return;
  }

  mantenimientos.forEach((mantenimiento, indice) => {
    const li = document.createElement("li");
    li.appendChild(document.createTextNode(mantenimiento.descripcion()));

    const botonBorrar = document.createElement("button");
    botonBorrar.textContent = "Borrar";
    botonBorrar.className = "boton-borrar";
    botonBorrar.type = "button";

    botonBorrar.addEventListener("click", () => {
      const confirmar = confirm(
        "¿Estás seguro de que deseas eliminar este mantenimiento?"
      );

      if (!confirmar) {
        mostrarMensaje("No se eliminó ningún registro.", "info");
        return;
      }

      ultimoEliminado = {
        mantenimiento: mantenimientos[indice],
        indice: indice
      };

      mantenimientos.splice(indice, 1);
      mostrarMantenimientos();

      mostrarMensaje(
        "Registro eliminado. Puedes deshacer esta acción.",
        "info"
      );

      mostrarBotonDeshacer();
    });

    li.appendChild(botonBorrar);
    lista.appendChild(li);
  });
}

// Crear opción para recuperar el último registro eliminado
function mostrarBotonDeshacer() {
  const botonAnterior = document.querySelector(".boton-deshacer");

  if (botonAnterior) {
    botonAnterior.remove();
  }

  const botonDeshacer = document.createElement("button");
  botonDeshacer.textContent = "Deshacer eliminación";
  botonDeshacer.className = "boton-secundario boton-deshacer";
  botonDeshacer.type = "button";

  botonDeshacer.addEventListener("click", () => {
    if (ultimoEliminado === null) return;

    mantenimientos.splice(
      ultimoEliminado.indice,
      0,
      ultimoEliminado.mantenimiento
    );

    ultimoEliminado = null;
    mostrarMantenimientos();
    mostrarMensaje("El registro fue recuperado correctamente.", "exito");
    botonDeshacer.remove();
  });

  mensaje.insertAdjacentElement("afterend", botonDeshacer);
}
