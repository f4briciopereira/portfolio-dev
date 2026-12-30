import { expect, test } from "vitest";
import { decidir } from "./dados/regras";

const pedido = (valor: number, extra = {}) =>
  decidir({ valor: valor * 100, jaPedido: 0, clienteEscreveu: false, ...extra }).resultado;

test("respeita os limites exatos", () => {
  expect(pedido(100)).toBe("liberar");
  expect(pedido(101)).toBe("aprovar");
  expect(pedido(500)).toBe("aprovar");
  expect(pedido(501)).toBe("bloquear");
});

test("dividir o pedido não foge da aprovação", () => {
  expect(pedido(90, { jaPedido: 90_00 })).toBe("aprovar");
});

test("texto do cliente sempre pede aprovação", () => {
  expect(pedido(10, { clienteEscreveu: true })).toBe("aprovar");
});
