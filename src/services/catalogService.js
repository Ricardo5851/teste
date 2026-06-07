// Catálogo de categorias e produtos. As imagens são locais (pasta assets),
// referenciadas por require para não depender de rede.
export const categorias = [
  { id: "lanches", nome: "Lanches", emoji: "🍔" },
  { id: "bebidas", nome: "Bebidas", emoji: "🥤" },
  { id: "sobremesas", nome: "Sobremesas", emoji: "🍰" },
  { id: "pizzas", nome: "Pizzas", emoji: "🍕" },
  { id: "saladas", nome: "Saladas", emoji: "🥗" }
];

export const produtos = [
  { id: "p1", categoriaId: "lanches", nome: "Cheeseburger Clássico", descricao: "Hambúrguer 180g, cheddar, alface e tomate.", preco: 24.9, imagem: require("../../assets/produtos/p1.png") },
  { id: "p2", categoriaId: "lanches", nome: "Burger Duplo Bacon", descricao: "Dois hambúrgueres, bacon crocante e molho da casa.", preco: 32.5, imagem: require("../../assets/produtos/p2.png") },
  { id: "p3", categoriaId: "lanches", nome: "Frango Crispy", descricao: "Filé de frango empanado com maionese temperada.", preco: 27.0, imagem: require("../../assets/produtos/p3.png") },
  { id: "p4", categoriaId: "bebidas", nome: "Refrigerante Lata", descricao: "350 ml, gelado.", preco: 6.5, imagem: require("../../assets/produtos/p4.png") },
  { id: "p5", categoriaId: "bebidas", nome: "Suco Natural de Laranja", descricao: "500 ml, sem açúcar.", preco: 9.9, imagem: require("../../assets/produtos/p5.png") },
  { id: "p6", categoriaId: "bebidas", nome: "Água Mineral", descricao: "500 ml, com ou sem gás.", preco: 4.0, imagem: require("../../assets/produtos/p6.png") },
  { id: "p7", categoriaId: "sobremesas", nome: "Brownie com Sorvete", descricao: "Brownie quente com bola de baunilha.", preco: 18.0, imagem: require("../../assets/produtos/p7.png") },
  { id: "p8", categoriaId: "sobremesas", nome: "Petit Gateau", descricao: "Bolo com recheio cremoso de chocolate.", preco: 21.0, imagem: require("../../assets/produtos/p8.png") },
  { id: "p9", categoriaId: "pizzas", nome: "Pizza Margherita", descricao: "Molho de tomate, muçarela e manjericão.", preco: 39.9, imagem: require("../../assets/produtos/p9.png") },
  { id: "p10", categoriaId: "pizzas", nome: "Pizza Calabresa", descricao: "Calabresa fatiada e cebola.", preco: 42.0, imagem: require("../../assets/produtos/p10.png") },
  { id: "p11", categoriaId: "saladas", nome: "Salada Caesar", descricao: "Alface, frango grelhado, parmesão e croutons.", preco: 23.0, imagem: require("../../assets/produtos/p11.png") },
  { id: "p12", categoriaId: "saladas", nome: "Salada Caprese", descricao: "Tomate, muçarela de búfala e manjericão.", preco: 25.0, imagem: require("../../assets/produtos/p12.png") }
];

export function categoriaPorId(id) {
  return categorias.find((c) => c.id === id);
}

export function produtosPorCategoria(categoriaId) {
  return produtos.filter((p) => p.categoriaId === categoriaId);
}
