const API_URL = 'https://retoolapi.dev/jyikq6/data';

async function obtenerPrestamos() {
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) {
      throw new Error("Error al obtener los prestamos");
    }
    const prestamos = await respuesta.json();
    return prestamos;
  } catch (error) {
    console.error("Error en obtenerPrestamos:", error);
    throw error;
  }
}

async function obtenerPrestamoPorId(id) {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`);
    if (!respuesta.ok) {
      throw new Error("Error al obtener el prestamo por ID");
    }
    const prestamo = await respuesta.json();
    return prestamo;
  } catch (error) {
    console.error("Error en obtenerPrestamoPorId:", error);
    throw error;
  }
}

async function crearPrestamo(prestamo) {
  try {
    const respuesta = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(prestamo),
    });
    if (!respuesta.ok) {
      throw new Error("Error al crear el prestamo");
    }
    const nuevoPrestamo = await respuesta.json();
    return nuevoPrestamo;
  } catch (error) {
    console.error("Error en crearPrestamo:", error);
    throw error;
  }
}

async function actualizarPrestamo(id, prestamo) {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(prestamo),
    });
    if (!respuesta.ok) {
      throw new Error("Error al actualizar el prestamo");
    }
    const prestamoActualizado = await respuesta.json();
    return prestamoActualizado;
  } catch (error) {
    console.error("Error en actualizarPrestamo:", error);
    throw error;
  }
}

async function eliminarPrestamo(id) {
  try {
    const respuesta = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!respuesta.ok) {
      throw new Error("Error al eliminar el prestamo");
    }
    return true;
  } catch (error) {
    console.error("Error en eliminarPrestamo:", error);
    throw error;
  }
}

if (typeof window !== 'undefined') {
  window.obtenerPrestamos = obtenerPrestamos;
  window.obtenerPrestamoPorId = obtenerPrestamoPorId;
  window.crearPrestamo = crearPrestamo;
  window.actualizarPrestamo = actualizarPrestamo;
  window.eliminarPrestamo = eliminarPrestamo;
}
