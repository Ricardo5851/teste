import { View, Text, StyleSheet, Switch } from "react-native";
import { useTheme } from "../context/ThemeContext";

export default function ConfiguracoesScreen() {
  const { tema, modo, alternar } = useTheme();
  const escuro = modo === "escuro";

  return (
    <View style={[styles.tela, { backgroundColor: tema.fundo }]}>
      <Text style={[styles.titulo, { color: tema.texto }]}>Configurações</Text>

      <View style={[styles.linha, { backgroundColor: tema.cartao, borderColor: tema.borda }]}>
        <View>
          <Text style={[styles.rotulo, { color: tema.texto }]}>Tema escuro</Text>
          <Text style={[styles.desc, { color: tema.textoFraco }]}>
            {escuro ? "Ativado" : "Desativado"}
          </Text>
        </View>
        <Switch
          value={escuro}
          onValueChange={alternar}
          trackColor={{ true: tema.primaria, false: tema.borda }}
          thumbColor="#ffffff"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1, padding: 20 },
  titulo: { fontSize: 22, fontWeight: "800", marginBottom: 18 },
  linha: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 14,
    padding: 18
  },
  rotulo: { fontSize: 16, fontWeight: "700" },
  desc: { fontSize: 13, marginTop: 4 }
});
