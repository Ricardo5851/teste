import { createContext, useContext, useMemo, useState } from "react";
import PropTypes from "prop-types";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // Cada item: { produto, quantidade }
  const [itens, setItens] = useState([]);

  function adicionar(produto, quantidade = 1) {
    setItens((atual) => {
      const i = atual.findIndex((it) => it.produto.id === produto.id);
      if (i >= 0) {
        const copia = [...atual];
        copia[i] = { ...copia[i], quantidade: copia[i].quantidade + quantidade };
        return copia;
      }
      return [...atual, { produto, quantidade }];
    });
  }

  function alterarQuantidade(produtoId, quantidade) {
    setItens((atual) =>
      atual.flatMap((it) => {
        if (it.produto.id !== produtoId) return [it];
        return quantidade <= 0 ? [] : [{ ...it, quantidade }];
      })
    );
  }

  function remover(produtoId) {
    setItens((atual) => atual.filter((it) => it.produto.id !== produtoId));
  }

  function limpar() {
    setItens([]);
  }

  const total = itens.reduce((s, it) => s + it.produto.preco * it.quantidade, 0);
  const quantidadeTotal = itens.reduce((s, it) => s + it.quantidade, 0);

  const valor = useMemo(
    () => ({ itens, adicionar, alterarQuantidade, remover, limpar, total, quantidadeTotal }),
    [itens, total, quantidadeTotal]
  );

  return <CartContext.Provider value={valor}>{children}</CartContext.Provider>;
}

CartProvider.propTypes = { children: PropTypes.node };

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider.");
  return ctx;
}
