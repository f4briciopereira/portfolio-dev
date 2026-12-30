// As mesmas regras do Alçada, na mesma ordem. Valores em centavos.
export const LIMITE_AUTOMATICO = 100_00;
export const LIMITE_COM_APROVACAO = 500_00;

export type Decisao = { resultado: "liberar" | "aprovar" | "bloquear"; motivo: string };

export function decidir(pedido: { valor: number; jaPedido: number; clienteEscreveu: boolean }): Decisao {
  const total = pedido.valor + pedido.jaPedido;

  if (total > LIMITE_COM_APROVACAO) {
    return { resultado: "bloquear", motivo: "A soma desta compra passa de R$ 500." };
  }
  if (total > LIMITE_AUTOMATICO) {
    return { resultado: "aprovar", motivo: "A soma desta compra passa de R$ 100." };
  }
  if (pedido.clienteEscreveu) {
    return { resultado: "aprovar", motivo: "A IA leu um texto do cliente, e ele pode ter tentado enganar." };
  }
  return { resultado: "liberar", motivo: "Valor pequeno e sem texto do cliente." };
}
