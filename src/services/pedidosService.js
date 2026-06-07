// Pedidos mock iniciais. Os itens reaproveitam as imagens locais dos produtos.
export const pedidosIniciais = [
  {
    id: "PED-1024",
    data: "28/05/2026",
    status: "Entregue",
    pagamento: "Cartão de crédito",
    endereco: "Rua da Carioca, 45 - Centro, RJ",
    total: 58.4,
    itens: [
      { nome: "Cheeseburger Clássico", quantidade: 1, preco: 24.9, imagem: require("../../assets/produtos/p1.png") },
      { nome: "Pizza Calabresa", quantidade: 1, preco: 33.5, imagem: require("../../assets/produtos/p10.png") }
    ]
  },
  {
    id: "PED-1031",
    data: "31/05/2026",
    status: "A caminho",
    pagamento: "Pix",
    endereco: "Av. Rio Branco, 150 - Centro, RJ",
    total: 27.0,
    itens: [{ nome: "Frango Crispy", quantidade: 1, preco: 27.0, imagem: require("../../assets/produtos/p3.png") }]
  }
];
