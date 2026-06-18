export function agregarProductoAlCarrito(cartItems, producto) {
  const productoExistente = cartItems.find((item) => item.id === producto.id);

  if (productoExistente) {
    return cartItems.map((item) =>
      item.id === producto.id ? { ...item, quantity: item.quantity + 1 } : item,
    );
  }

  return [...cartItems, { ...producto, quantity: 1 }];
}

export function calcularTotalCarrito(cartItems) {
  return cartItems.reduce((total, item) => total + Number(item.precio || 0) * item.quantity, 0);
}

export function contarItemsCarrito(cartItems) {
  return cartItems.reduce((total, item) => total + item.quantity, 0);
}
