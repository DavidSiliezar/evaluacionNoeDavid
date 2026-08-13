const tablaPrestamos = document.getElementById("tablaPrestamos");
const formPrestamo = document.getElementById("formPrestamo");
const mensaje = document.getElementById("mensaje");
const txtIdPrestamo = document.getElementById("txtIdPrestamo");
const txtSolicitante = document.getElementById("txtSolicitante");
const txtEquipo = document.getElementById("txtEquipo");
const txtfechaPrestamo = document.getElementById("txtfechaPrestamo");
const selectCategoria = document.getElementById("selectCategoria");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");

document.addEventListener("DOMContentLoaded", async function () {
  await cargarPrestamos();
});

function limpiarFormulario() {
  formPrestamo.reset();
  txtIdPrestamo.value = "";
  btnGuardar.textContent = "Guardar prestamo";
  btnGuardar.className = "btn btn-primary";
  btnCancelar.classList.add("d-none");
}

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = `alert alert-${tipo}`;

  setTimeout(function () {
    mensaje.className = "alert d-none";
    mensaje.textContent = "";
  }, 3000);
}

formPrestamo.addEventListener("submit", async function (event) {
  event.preventDefault();
  const id = txtIdPrestamo.value.trim();
  const solicitante = txtSolicitante.value.trim();
  const equipo = txtEquipo.value.trim();
  const fechaPrestamo = txtfechaPrestamo.value.trim();
  const estado = selectCategoria.value.trim();

  if (
    solicitante === "" ||
    equipo === "" ||
    fechaPrestamo === "" ||
    estado === ""
  ) {
    mostrarMensaje("Todos los campos son obligatorios.", "danger");
    return;
  }

  const prestamo = {
    Solicitante: solicitante,
    Equipo: equipo,
    FechaPrestamo: fechaPrestamo,
    Estado: estado,
  };

  try {
    if (id !== "") {
      await actualizarPrestamo(id, prestamo);
      mostrarMensaje("Prestamo actualizado correctamente.", "success");
    } else {
      await crearPrestamo(prestamo);
      mostrarMensaje("Prestamo guardado correctamente.", "success");
    }
    limpiarFormulario();
    await cargarPrestamos();
  } catch (error) {
    mostrarMensaje("No se pudo guardar el prestamo.", "danger");
  }
});

btnCancelar.addEventListener("click", function () {
  limpiarFormulario();
});

async function cargarPrestamos() {
  try {
    const prestamos = await obtenerPrestamos();
    tablaPrestamos.innerHTML = "";

    if (!prestamos || prestamos.length === 0) {
      tablaPrestamos.innerHTML = `<tr><td colspan="6" class="text-center">No hay prestamos registrados</td></tr>`;
      return;
    }

    prestamos.forEach(function (prestamo) {
      const solicitante = prestamo.Solicitante || "Sin solicitante";
      const equipo = prestamo.Equipo || "Sin equipo";
      const fechaPrestamo = prestamo.FechaPrestamo || "Sin fecha";
      const estado = prestamo.Estado || "Sin estado";
      const stock = prestamo.Stock || prestamo.stock || "Sin stock";
      const categoria = prestamo.Categoria || prestamo.categoria || "Sin categoría";

      tablaPrestamos.innerHTML += `
        <tr>
          <td>${prestamo.id}</td>
          <td>${solicitante}</td>
          <td>${equipo}</td>
          <td>${fechaPrestamo}</td>
          <td>${estado}</td>
          <td>
            <button type="button" class="btn btn-warning btn-sm me-2" onclick="colocarDatosFormulario(${prestamo.id})">Editar</button>
            <button type="button" class="btn btn-danger btn-sm" onclick="borrarPrestamo(${prestamo.id})">Eliminar</button>
          </td>
        </tr>
      `;
    });
  } catch (error) {
    mostrarMensaje("No se pudieron cargar los prestamos.", "danger");
  }
}

async function colocarDatosFormulario(id) {
  try {
    const prestamo = await obtenerPrestamoPorId(id);
    txtIdPrestamo.value = prestamo.id;
    txtSolicitante.value = prestamo.Solicitante || prestamo.solicitante || "";
    txtEquipo.value = prestamo.Equipo || prestamo.equipo || "";
    txtfechaPrestamo.value = prestamo.FechaPrestamo || prestamo.fechaPrestamo || "";

    const estadoValor = prestamo.Estado || prestamo.estado || "";
    let optionExists = false;
    for (let i = 0; i < selectCategoria.options.length; i++) {
      if (selectCategoria.options[i].value === estadoValor) {
        optionExists = true;
        break;
      }
    }
    if (!optionExists && estadoValor !== "") {
      const option = document.createElement("option");
      option.value = estadoValor;
      option.textContent = estadoValor;
      selectCategoria.appendChild(option);
    }
    selectCategoria.value = estadoValor;

    btnGuardar.textContent = "Actualizar prestamo";
    btnGuardar.className = "btn btn-primary";
    btnCancelar.classList.remove("d-none");
  } catch (error) {
    mostrarMensaje("No se pudo cargar el prestamo para editar.", "danger");
  }
}

async function borrarPrestamo(id) {
  const confirmar = confirm("¿Deseas eliminar este prestamo?");
  if (!confirmar) {
    return;
  }
  try {
    await eliminarPrestamo(id);
    mostrarMensaje("Prestamo eliminado correctamente.", "success");
    limpiarFormulario();
    await cargarPrestamos();
  } catch (error) {
    mostrarMensaje("No se pudo eliminar el prestamo.", "danger");
  }
}

window.colocarDatosFormulario = colocarDatosFormulario;
window.borrarPrestamo = borrarPrestamo;
