import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";

// Seletor de quantidade (- valor +), com mínimo configurável.
export default function ContadorQuantidade({ valor, aoMudar, minimo = 1 }) {
  const { tema } = useTheme();

  return (
    <View style={styles.linha}>
      <TouchableOpacity
        style={[styles.botao, { borderColor: tema.borda }]}
        onPress={() => aoMudar(Math.max(minimo, valor - 1))}
      >
        <Text style={[styles.sinal, { color: tema.texto }]}>−</Text>
      </TouchableOpacity>

      <Text style={[styles.valor, { color: tema.texto }]}>{valor}</Text>

      <TouchableOpacity
        style={[styles.botao, { borderColor: tema.borda }]}
        onPress={() => aoMudar(valor + 1)}
      >
        <Text style={[styles.sinal, { color: tema.texto }]}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

ContadorQuantidade.propTypes = {
  valor: PropTypes.number.isRequired,
  aoMudar: PropTypes.func.isRequired,
  minimo: PropTypes.number
};

const styles = StyleSheet.create({
  linha: { flexDirection: "row", alignItems: "center" },
  botao: { width: 40, height: 40, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  sinal: { fontSize: 22, fontWeight: "700" },
  valor: { fontSize: 18, fontWeight: "800", minWidth: 44, textAlign: "center" }
});
