import { View, Text, Image, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";
import { moeda } from "../utils/formato";

const coresStatus = {
  "Em preparo": "#d98324",
  "A caminho": "#2f6db5",
  Entregue: "#2f8f5b"
};

// Item único de pedido, reutilizado pela FlatList de pedidos.
export default function PedidoCard({ pedido }) {
  const { tema } = useTheme();
  const cor = coresStatus[pedido.status] || tema.textoFraco;
  const capa = pedido.itens[0]?.imagem;

  return (
    <View style={[styles.card, { backgroundColor: tema.cartao, borderColor: tema.borda }]}>
      {capa ? <Image source={capa} style={styles.capa} resizeMode="cover" /> : null}
      <View style={styles.info}>
        <View style={styles.linha}>
          <Text style={[styles.id, { color: tema.texto }]}>{pedido.id}</Text>
          <Text style={[styles.status, { color: cor }]}>{pedido.status}</Text>
        </View>
        <Text style={[styles.data, { color: tema.textoFraco }]} numberOfLines={1}>
          {pedido.itens.map((i) => i.nome).join(", ")}
        </Text>
        <Text style={[styles.rodape, { color: tema.textoFraco }]}>
          {pedido.data} · <Text style={{ color: tema.primaria, fontWeight: "800" }}>{moeda(pedido.total)}</Text>
        </Text>
      </View>
    </View>
  );
}

PedidoCard.propTypes = {
  pedido: PropTypes.shape({
    id: PropTypes.string.isRequired,
    data: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    total: PropTypes.number.isRequired,
    itens: PropTypes.array.isRequired
  }).isRequired
};

const styles = StyleSheet.create({
  card: { flexDirection: "row", borderWidth: 1, borderRadius: 16, overflow: "hidden", marginBottom: 12 },
  capa: { width: 92, height: 92 },
  info: { flex: 1, padding: 14, justifyContent: "center" },
  linha: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  id: { fontSize: 15, fontWeight: "800" },
  status: { fontSize: 13, fontWeight: "700" },
  data: { fontSize: 13, marginTop: 5 },
  rodape: { fontSize: 13, marginTop: 8 }
});
