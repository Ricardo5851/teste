import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";
import { moeda } from "../utils/formato";

// Item único de produto, reutilizado pela lista de produtos.
export default function ProdutoCard({ produto, aoPressionar }) {
  const { tema } = useTheme();
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={aoPressionar}
      style={[styles.card, { backgroundColor: tema.cartao, borderColor: tema.borda }]}
    >
      <Image source={produto.imagem} style={styles.imagem} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={[styles.nome, { color: tema.texto }]}>{produto.nome}</Text>
        <Text style={[styles.desc, { color: tema.textoFraco }]} numberOfLines={2}>
          {produto.descricao}
        </Text>
        <Text style={[styles.preco, { color: tema.primaria }]}>{moeda(produto.preco)}</Text>
      </View>
    </TouchableOpacity>
  );
}

ProdutoCard.propTypes = {
  produto: PropTypes.shape({
    nome: PropTypes.string.isRequired,
    descricao: PropTypes.string.isRequired,
    preco: PropTypes.number.isRequired,
    imagem: PropTypes.number.isRequired
  }).isRequired,
  aoPressionar: PropTypes.func.isRequired
};

const styles = StyleSheet.create({
  card: { flexDirection: "row", borderWidth: 1, borderRadius: 14, overflow: "hidden", marginBottom: 12 },
  imagem: { width: 96, height: 96 },
  info: { flex: 1, padding: 12, justifyContent: "center" },
  nome: { fontSize: 15, fontWeight: "700", marginBottom: 4 },
  desc: { fontSize: 13, lineHeight: 18, marginBottom: 6 },
  preco: { fontSize: 15, fontWeight: "800" }
});
