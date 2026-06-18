import { describe, expect, test } from 'vitest';
import { agregarProductoAlCarrito, calcularTotalCarrito } from './cartUtils';

describe('cartUtils', () => {
  test('agrega un producto nuevo con cantidad 1', () => {
    const producto = { id: 1, nombre: 'iPhone 16', precio: 799 };

    const resultado = agregarProductoAlCarrito([], producto);

    expect(resultado).toEqual([{ ...producto, quantity: 1 }]);
  });

  test('si el producto ya existe incrementa la cantidad', () => {
    const producto = { id: 1, nombre: 'iPhone 16', precio: 799 };
    const carritoActual = [{ ...producto, quantity: 1 }];

    const resultado = agregarProductoAlCarrito(carritoActual, producto);

    expect(resultado).toEqual([{ ...producto, quantity: 2 }]);
  });

  test('calcula el total respetando cantidad por item', () => {
    const carrito = [
      { id: 1, nombre: 'iPhone 16', precio: 799, quantity: 2 },
      { id: 2, nombre: 'AirPods 4', precio: 129, quantity: 1 },
    ];

    expect(calcularTotalCarrito(carrito)).toBe(1727);
  });
});
