import { View, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import Avatar from "../components/Avatar";
import Botao from "../components/Botao";

const FOTO_PADRAO = require("../../assets/avatar.png");

export default function PerfilScreen() {
  const { usuario, sair } = useAuth();
  const { tema } = useTheme();

  return (
    <View style={[styles.tela, { backgroundColor: tema.fundo }]}>
      <Avatar fonte={FOTO_PADRAO} tamanho={120} />
      <Text style={[styles.nome, { color: tema.texto }]}>{usuario?.nome}</Text>
      <Text style={[styles.email, { color: tema.textoFraco }]}>{usuario?.email}</Text>

      <View style={[styles.cartao, { backgroundColor: tema.cartao, borderColor: tema.borda }]}>
        <Linha rotulo="Plano" valor="InfnetFood Free" />
        <Linha rotulo="Endereço padrão" valor="Centro, Rio de Janeiro" />
        <Linha rotulo="Pedidos realizados" valor="2" />
      </View>

      <View style={styles.acao}>
        <Botao titulo="Sair da conta" variante="secundario" aoPressionar={sair} />
      </View>
    </View>
  );
}

function Linha({ rotulo, valor }) {
  const { tema } = useTheme();
  return (
    <View style={styles.linha}>
      <Text style={[styles.linhaRotulo, { color: tema.textoFraco }]}>{rotulo}</Text>
      <Text style={[styles.linhaValor, { color: tema.texto }]}>{valor}</Text>
    </View>
  );
}

Linha.propTypes = {
  rotulo: PropTypes.string.isRequired,
  valor: PropTypes.string.isRequired
};

const styles = StyleSheet.create({
  tela: { flex: 1, alignItems: "center", paddingTop: 32, paddingHorizontal: 24 },
  nome: { fontSize: 22, fontWeight: "800", marginTop: 16 },
  email: { fontSize: 15, marginTop: 4 },
  cartao: { width: "100%", borderWidth: 1, borderRadius: 14, padding: 8, marginTop: 28 },
  linha: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12, paddingHorizontal: 10 },
  linhaRotulo: { fontSize: 14 },
  linhaValor: { fontSize: 14, fontWeight: "700" },
  acao: { width: "100%", marginTop: 28 }
});
