import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";

// Item único de restaurante, reutilizado pela lista do mapa.
export default function RestauranteCard({ restaurante, aoPressionar }) {
  const { tema } = useTheme();
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={aoPressionar}
      style={[styles.card, { backgroundColor: tema.cartao, borderColor: tema.borda }]}
    >
      <Image source={restaurante.imagem} style={styles.imagem} resizeMode="cover" />
      <View style={styles.info}>
        <Text style={[styles.nome, { color: tema.texto }]}>{restaurante.nome}</Text>
        <Text style={[styles.end, { color: tema.textoFraco }]} numberOfLines={1}>
          {restaurante.endereco}
        </Text>
        <Text style={[styles.nota, { color: tema.primaria }]}>★ {restaurante.nota.toFixed(1)}</Text>
      </View>
    </TouchableOpacity>
  );
}

RestauranteCard.propTypes = {
  restaurante: PropTypes.shape({
    nome: PropTypes.string.isRequired,
    endereco: PropTypes.string.isRequired,
    nota: PropTypes.number.isRequired,
    imagem: PropTypes.number.isRequired
  }).isRequired,
  aoPressionar: PropTypes.func.isRequired
};

const styles = StyleSheet.create({
  card: { flexDirection: "row", borderWidth: 1, borderRadius: 14, overflow: "hidden", marginBottom: 12 },
  imagem: { width: 84, height: 84 },
  info: { flex: 1, padding: 12, justifyContent: "center" },
  nome: { fontSize: 15, fontWeight: "700" },
  end: { fontSize: 13, marginTop: 3 },
  nota: { fontSize: 14, fontWeight: "800", marginTop: 6 }
});
