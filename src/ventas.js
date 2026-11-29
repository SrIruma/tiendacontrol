// Cálculo del total de una venta
function calcularTotal(items) {
  // Corrección: se suma el precio por la cantidad de cada artículo.
  return items.reduce((total, item) => total + item.precio * item.cantidad, 0);
}

module.exports = { calcularTotal };
