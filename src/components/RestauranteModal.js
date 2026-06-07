import { useEffect, useRef } from "react";
import { Modal, View, Text, Image, StyleSheet, TouchableOpacity, Animated, Linking, ScrollView } from "react-native";
import PropTypes from "prop-types";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import { moeda } from "../utils/formato";

// Detalhe do restaurante exibido ao centro da tela, com transição de entrada.
export default function RestauranteModal({ restaurante, visivel, aoFechar }) {
  const { tema } = useTheme();
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: visivel ? 1 : 0,
      duration: 260,
      useNativeDriver: true
    }).start();
  }, [visivel, anim]);

  if (!restaurante) return null;

  return (
    <Modal visible={visivel} transparent animationType="none" onRequestClose={aoFechar}>
      <View style={styles.fundo}>
        <Animated.View
          style={[
            styles.cartao,
            {
              backgroundColor: tema.cartao,
              opacity: anim,
              transform: [
                { scale: anim.interpolate({ inputRange: [0, 1], outputRange: [0.85, 1] }) }
              ]
            }
          ]}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            <View>
              <Image source={restaurante.imagem} style={styles.capa} resizeMode="cover" />
              <TouchableOpacity style={styles.fechar} onPress={aoFechar}>
                <Ionicons name="close" size={22} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.corpo}>
              <Text style={[styles.nome, { color: tema.texto }]}>{restaurante.nome}</Text>
              <Text style={[styles.nota, { color: tema.primaria }]}>★ {restaurante.nota.toFixed(1)}</Text>
              <Text style={[styles.endereco, { color: tema.textoFraco }]}>{restaurante.endereco}</Text>
              <Text style={[styles.descricao, { color: tema.texto }]}>{restaurante.descricao}</Text>

              <View style={[styles.item, { borderColor: tema.borda }]}>
                <Text style={[styles.itemRotulo, { color: tema.textoFraco }]}>Destaque do cardápio</Text>
                <View style={styles.itemLinha}>
                  <Text style={[styles.itemNome, { color: tema.texto }]}>{restaurante.item.nome}</Text>
                  <Text style={[styles.itemPreco, { color: tema.primaria }]}>{moeda(restaurante.item.preco)}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={[styles.mapa, { backgroundColor: tema.primaria }]}
                onPress={() => Linking.openURL(restaurante.mapsUrl)}
              >
                <Ionicons name="location-outline" size={18} color={tema.primariaTexto} />
                <Text style={[styles.mapaTexto, { color: tema.primariaTexto }]}>Ver no Google Maps</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </Animated.View>
      </View>
    </Modal>
  );
}

RestauranteModal.propTypes = {
  restaurante: PropTypes.object,
  visivel: PropTypes.bool.isRequired,
  aoFechar: PropTypes.func.isRequired
};

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: "rgba(0,0,0,0.55)", alignItems: "center", justifyContent: "center", padding: 22 },
  cartao: { width: "100%", maxWidth: 440, maxHeight: "85%", borderRadius: 22, overflow: "hidden" },
  capa: { width: "100%", aspectRatio: 16 / 9 },
  fechar: { position: "absolute", top: 12, right: 12, width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(0,0,0,0.45)", alignItems: "center", justifyContent: "center" },
  corpo: { padding: 20 },
  nome: { fontSize: 21, fontWeight: "800" },
  nota: { fontSize: 15, fontWeight: "800", marginTop: 6 },
  endereco: { fontSize: 14, marginTop: 6 },
  descricao: { fontSize: 14.5, lineHeight: 22, marginTop: 12 },
  item: { borderWidth: 1, borderRadius: 14, padding: 14, marginTop: 18 },
  itemRotulo: { fontSize: 12, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.5 },
  itemLinha: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 8 },
  itemNome: { fontSize: 15, fontWeight: "700", flex: 1, paddingRight: 8 },
  itemPreco: { fontSize: 15, fontWeight: "800" },
  mapa: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 13, borderRadius: 12, marginTop: 18 },
  mapaTexto: { fontSize: 14.5, fontWeight: "700" }
});
