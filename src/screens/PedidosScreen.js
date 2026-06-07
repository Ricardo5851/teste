import { View, Text, FlatList, StyleSheet } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { usePedidos } from "../context/PedidosContext";
import PedidoCard from "../components/PedidoCard";
import Aparecer from "../components/Aparecer";

export default function PedidosScreen() {
  const { tema } = useTheme();
  const { pedidos } = usePedidos();

  return (
    <View style={[styles.tela, { backgroundColor: tema.fundo }]}>
      <FlatList
        data={pedidos}
        keyExtractor={(p) => p.id}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <Text style={[styles.titulo, { color: tema.texto }]}>Meus pedidos</Text>
        }
        ListEmptyComponent={
          <Text style={[styles.vazio, { color: tema.textoFraco }]}>
            Você ainda não fez pedidos.
          </Text>
        }
        renderItem={({ item, index }) => (
          <Aparecer indice={index}>
            <PedidoCard pedido={item} />
          </Aparecer>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  lista: { padding: 16 },
  titulo: { fontSize: 22, fontWeight: "800", marginBottom: 14 },
  vazio: { fontSize: 15, textAlign: "center", marginTop: 40 }
});
