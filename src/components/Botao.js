import { Text, StyleSheet, TouchableOpacity } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";

export default function Botao({ titulo, aoPressionar, variante = "primario", desabilitado = false }) {
  const { tema } = useTheme();
  const primario = variante === "primario";

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={aoPressionar}
      disabled={desabilitado}
      style={[
        styles.base,
        {
          backgroundColor: primario ? tema.primaria : "transparent",
          borderColor: tema.primaria,
          opacity: desabilitado ? 0.5 : 1
        }
      ]}
    >
      <Text style={[styles.texto, { color: primario ? tema.primariaTexto : tema.primaria }]}>
        {titulo}
      </Text>
    </TouchableOpacity>
  );
}

Botao.propTypes = {
  titulo: PropTypes.string.isRequired,
  aoPressionar: PropTypes.func.isRequired,
  variante: PropTypes.oneOf(["primario", "secundario"]),
  desabilitado: PropTypes.bool
};

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: "center"
  },
  texto: { fontSize: 15, fontWeight: "700" }
});
