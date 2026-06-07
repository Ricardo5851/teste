import { Text, StyleSheet, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";

// Item único de categoria, reutilizado pela FlatList da Home.
export default function CategoriaCard({ categoria, aoPressionar }) {
  const { tema } = useTheme();
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={aoPressionar}
      style={[styles.card, { backgroundColor: tema.cartao, borderColor: tema.borda }]}
    >
      <Text style={styles.emoji}>{categoria.emoji}</Text>
      <Text style={[styles.nome, { color: tema.texto }]}>{categoria.nome}</Text>
    </TouchableOpacity>
  );
}

CategoriaCard.propTypes = {
  categoria: PropTypes.shape({
    nome: PropTypes.string.isRequired,
    emoji: PropTypes.string.isRequired
  }).isRequired,
  aoPressionar: PropTypes.func.isRequired
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 22,
    margin: 6,
    alignItems: "center"
  },
  emoji: { fontSize: 38, marginBottom: 8 },
  nome: { fontSize: 15, fontWeight: "700" }
});
