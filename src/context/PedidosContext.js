import { createContext, useContext, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { pedidosIniciais } from "../services/pedidosService";

const PedidosContext = createContext(null);

export function PedidosProvider({ children }) {
  const [pedidos, setPedidos] = useState(pedidosIniciais);

  // Cria um pedido a partir do carrinho e o coloca no topo da lista.
  function criarPedido({ itens, total, endereco, pagamento }) {
    const novo = {
      id: "PED-" + Date.now(),
      data: new Date().toLocaleDateString("pt-BR"),
      status: "Em preparo",
      pagamento,
      endereco,
      total,
      itens: itens.map((it) => ({
        nome: it.produto.nome,
        quantidade: it.quantidade,
        preco: it.produto.preco,
        imagem: it.produto.imagem
      }))
    };
    setPedidos((atual) => [novo, ...atual]);
    return novo;
  }

  const valor = useMemo(() => ({ pedidos, criarPedido }), [pedidos]);

  return <PedidosContext.Provider value={valor}>{children}</PedidosContext.Provider>;
}

PedidosProvider.propTypes = { children: PropTypes.node };

export function usePedidos() {
  const ctx = useContext(PedidosContext);
  if (!ctx) throw new Error("usePedidos deve ser usado dentro de PedidosProvider.");
  return ctx;
}
