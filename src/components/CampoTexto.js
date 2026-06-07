import { View, Text, TextInput, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";

export default function CampoTexto({
  rotulo,
  valor,
  aoMudar,
  placeholder,
  erro,
  segura = false,
  tipoTeclado = "default",
  autoCapitalize = "none"
}) {
  const { tema } = useTheme();

  return (
    <View style={styles.bloco}>
      <Text style={[styles.rotulo, { color: tema.texto }]}>{rotulo}</Text>
      <TextInput
        value={valor}
        onChangeText={aoMudar}
        placeholder={placeholder}
        placeholderTextColor={tema.textoFraco}
        secureTextEntry={segura}
        keyboardType={tipoTeclado}
        autoCapitalize={autoCapitalize}
        style={[
          styles.input,
          {
            color: tema.texto,
            backgroundColor: tema.superficie,
            borderColor: erro ? tema.erro : tema.borda
          }
        ]}
      />
      {erro ? <Text style={[styles.erro, { color: tema.erro }]}>{erro}</Text> : null}
    </View>
  );
}

CampoTexto.propTypes = {
  rotulo: PropTypes.string.isRequired,
  valor: PropTypes.string.isRequired,
  aoMudar: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  erro: PropTypes.string,
  segura: PropTypes.bool,
  tipoTeclado: PropTypes.string,
  autoCapitalize: PropTypes.string
};

const styles = StyleSheet.create({
  bloco: { marginBottom: 16 },
  rotulo: { fontSize: 13, fontWeight: "700", marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 12, fontSize: 15 },
  erro: { fontSize: 12.5, marginTop: 6 }
});
