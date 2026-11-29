// Validaciones para el registro de productos
function validarProducto({ nombre, precio, existencia }) {
  const errores = [];

  if (!nombre || nombre.trim() === "") {
    errores.push("El nombre del producto es obligatorio.");
  }
  if (typeof precio !== "number" || precio <= 0) {
    errores.push("El precio debe ser un número mayor que cero.");
  }
  if (!Number.isInteger(existencia) || existencia < 0) {
    errores.push("La existencia debe ser un entero mayor o igual a cero.");
  }

  return errores;
}

module.exports = { validarProducto };
