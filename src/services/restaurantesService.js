// Estabelecimentos reais do Centro/Lapa do Rio de Janeiro.
// Cada um tem um link do Google Maps (aberto via Linking) e imagem local
// condizente com o cardápio. Coordenadas usadas no mapa simulado.
function maps(nome, endereco) {
  const q = encodeURIComponent(`${nome}, ${endereco}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}

export const restaurantes = [
  {
    id: "r1", nome: "Confeitaria Colombo",
    endereco: "Rua Gonçalves Dias, 32 - Centro, RJ",
    descricao: "Café histórico de 1894, ícone da Belle Époque carioca, famoso por doces e salgados clássicos.",
    nota: 4.6, lat: -22.9050, lng: -43.1789,
    imagem: require("../../assets/restaurantes/r1.png"),
    item: { nome: "Bolo de nozes", preco: 24.0 }
  },
  {
    id: "r2", nome: "Bar Luiz",
    endereco: "Rua da Carioca, 39 - Centro, RJ",
    descricao: "Botequim tradicional fundado em 1887, referência em cozinha alemã e chope no Centro.",
    nota: 4.4, lat: -22.9069, lng: -43.1799,
    imagem: require("../../assets/restaurantes/r2.png"),
    item: { nome: "Salsichão com chucrute", preco: 46.0 }
  },
  {
    id: "r3", nome: "Cais do Oriente",
    endereco: "Rua Visconde de Itaboraí, 8 - Centro, RJ",
    descricao: "Casarão de 1878 com culinária contemporânea brasileira em ambiente requintado.",
    nota: 4.5, lat: -22.8998, lng: -43.1772,
    imagem: require("../../assets/restaurantes/r3.png"),
    item: { nome: "Peixe do dia grelhado", preco: 72.0 }
  },
  {
    id: "r4", nome: "Casa Cavé",
    endereco: "Rua Sete de Setembro, 137 - Centro, RJ",
    descricao: "Confeitaria mais antiga do Rio (1860), conhecida pelos doces finos e a arquitetura de época.",
    nota: 4.5, lat: -22.9039, lng: -43.1799,
    imagem: require("../../assets/restaurantes/r4.png"),
    item: { nome: "Éclair de chocolate", preco: 16.0 }
  },
  {
    id: "r5", nome: "Casa Paladino",
    endereco: "Rua Uruguaiana, 224 - Centro, RJ",
    descricao: "Armazém e bar centenário, com petiscos, frios e ambiente nostálgico no Centro.",
    nota: 4.3, lat: -22.9030, lng: -43.1808,
    imagem: require("../../assets/restaurantes/r5.png"),
    item: { nome: "Sanduíche de pernil", preco: 28.0 }
  },
  {
    id: "r6", nome: "Hachiko",
    endereco: "Travessa do Paço, 10 - Centro, RJ",
    descricao: "Casa japonesa no Centro, especializada em sushi e pratos quentes da culinária nipônica.",
    nota: 4.4, lat: -22.9018, lng: -43.1755,
    imagem: require("../../assets/restaurantes/r6.png"),
    item: { nome: "Combinado 16 peças", preco: 54.0 }
  },
  {
    id: "r7", nome: "Bar Brasil",
    endereco: "Av. Mem de Sá, 90 - Lapa, RJ",
    descricao: "Cervejaria histórica da Lapa, célebre pela cozinha alemã e pelo chope bem tirado.",
    nota: 4.5, lat: -22.9118, lng: -43.1806,
    imagem: require("../../assets/restaurantes/r7.png"),
    item: { nome: "Eisbein com chucrute", preco: 89.0 }
  },
  {
    id: "r8", nome: "Nova Capela",
    endereco: "Av. Mem de Sá, 96 - Lapa, RJ",
    descricao: "Restaurante tradicional da Lapa desde 1903, famoso pelo cabrito ao alho e óleo.",
    nota: 4.4, lat: -22.9119, lng: -43.1808,
    imagem: require("../../assets/restaurantes/r8.png"),
    item: { nome: "Cabrito ao alho e óleo", preco: 96.0 }
  },
  {
    id: "r9", nome: "Restaurante Albamar",
    endereco: "Praça Marechal Âncora, 184 - Centro, RJ",
    descricao: "Frutos do mar com vista para a Baía de Guanabara, em prédio histórico circular.",
    nota: 4.3, lat: -22.9043, lng: -43.1690,
    imagem: require("../../assets/restaurantes/r9.png"),
    item: { nome: "Filé de peixe à Albamar", preco: 84.0 }
  },
  {
    id: "r10", nome: "Brasserie Rosário",
    endereco: "Rua do Rosário, 34 - Centro, RJ",
    descricao: "Padaria e brasserie no coração do Centro, com pães artesanais, sanduíches e pratos do dia.",
    nota: 4.4, lat: -22.9011, lng: -43.1781,
    imagem: require("../../assets/restaurantes/r10.png"),
    item: { nome: "Croque-monsieur", preco: 34.0 }
  }
];

restaurantes.forEach((r) => { r.mapsUrl = maps(r.nome, r.endereco); });

export function restaurantePorId(id) {
  return restaurantes.find((r) => r.id === id);
}
