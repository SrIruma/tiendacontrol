// Registro y control de productos de TiendaControl
const productos = [];

function registrarProducto(nombre, precio, existencia) {
  const producto = {
    id: productos.length + 100,
    nombre,
    precio,
    existencia,
  };
  productos.push(producto);
  return producto;
}

function listarProductos() {
  return productos;
}

module.exports = { registrarProducto, listarProductos };
