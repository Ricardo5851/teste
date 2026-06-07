import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { moeda } from "../utils/formato";
import ContadorQuantidade from "../components/ContadorQuantidade";
import Botao from "../components/Botao";

export default function CarrinhoScreen({ navigation }) {
  const { tema } = useTheme();
  const { itens, alterarQuantidade, remover, total } = useCart();

  if (itens.length === 0) {
    return (
      <View style={[styles.vazio, { backgroundColor: tema.fundo }]}>
        <Text style={styles.emoji}>🛒</Text>
        <Text style={[styles.vazioTexto, { color: tema.textoFraco }]}>
          Seu carrinho está vazio.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.tela, { backgroundColor: tema.fundo }]}>
      <FlatList
        data={itens}
        keyExtractor={(it) => it.produto.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <View style={[styles.item, { backgroundColor: tema.cartao, borderColor: tema.borda }]}>
            <View style={styles.itemInfo}>
              <Text style={[styles.nome, { color: tema.texto }]}>{item.produto.nome}</Text>
              <Text style={[styles.preco, { color: tema.primaria }]}>
                {moeda(item.produto.preco * item.quantidade)}
              </Text>
            </View>
            <ContadorQuantidade
              valor={item.quantidade}
              aoMudar={(q) => alterarQuantidade(item.produto.id, q)}
              minimo={1}
            />
            <TouchableOpacity onPress={() => remover(item.produto.id)}>
              <Text style={[styles.remover, { color: tema.erro }]}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={[styles.rodape, { backgroundColor: tema.superficie, borderColor: tema.borda }]}>
        <View style={styles.totalLinha}>
          <Text style={[styles.totalRotulo, { color: tema.textoFraco }]}>Total</Text>
          <Text style={[styles.totalValor, { color: tema.texto }]}>{moeda(total)}</Text>
        </View>
        <Botao titulo="Ir para o checkout" aoPressionar={() => navigation.navigate("Checkout")} />
      </View>
    </View>
  );
}

CarrinhoScreen.propTypes = { navigation: PropTypes.object.isRequired };

const styles = StyleSheet.create({
  tela: { flex: 1 },
  lista: { padding: 16 },
  item: { borderWidth: 1, borderRadius: 14, padding: 16, marginBottom: 12 },
  itemInfo: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  nome: { fontSize: 15, fontWeight: "700", flex: 1, paddingRight: 8 },
  preco: { fontSize: 15, fontWeight: "800" },
  remover: { fontSize: 13, fontWeight: "700", marginTop: 12 },
  rodape: { borderTopWidth: 1, padding: 16 },
  totalLinha: { flexDirection: "row", justifyContent: "space-between", marginBottom: 14 },
  totalRotulo: { fontSize: 15 },
  totalValor: { fontSize: 20, fontWeight: "800" },
  vazio: { flex: 1, alignItems: "center", justifyContent: "center" },
  emoji: { fontSize: 54, marginBottom: 12 },
  vazioTexto: { fontSize: 16 }
});
