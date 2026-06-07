import { useState } from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { restaurantes } from "../services/restaurantesService";
import RestauranteCard from "../components/RestauranteCard";
import RestauranteModal from "../components/RestauranteModal";
import Aparecer from "../components/Aparecer";

const ALTURA_MAPA = 220;

const lats = restaurantes.map((r) => r.lat);
const lngs = restaurantes.map((r) => r.lng);
const minLat = Math.min(...lats), maxLat = Math.max(...lats);
const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);

function posicao(r) {
  const x = (r.lng - minLng) / (maxLng - minLng || 1);
  const y = (maxLat - r.lat) / (maxLat - minLat || 1);
  return { left: `${6 + x * 86}%`, top: 16 + y * (ALTURA_MAPA - 56) };
}

export default function MapaScreen() {
  const { tema } = useTheme();
  const [selecionado, setSelecionado] = useState(null);

  const mapa = (
    <View>
      <Text style={[styles.titulo, { color: tema.texto }]}>Restaurantes no Centro · RJ</Text>
      <View style={[styles.mapa, { backgroundColor: tema.superficie, borderColor: tema.borda }]}>
        <View style={[styles.via, styles.viaH, { backgroundColor: tema.borda }]} />
        <View style={[styles.via, styles.viaH2, { backgroundColor: tema.borda }]} />
        <View style={[styles.via, styles.viaV, { backgroundColor: tema.borda }]} />
        {restaurantes.map((r) => (
          <TouchableOpacity key={r.id} style={[styles.pin, posicao(r)]} onPress={() => setSelecionado(r)}>
            <Text style={styles.pinEmoji}>📍</Text>
          </TouchableOpacity>
        ))}
      </View>
      <Text style={[styles.legenda, { color: tema.textoFraco }]}>
        Toque em um marcador ou na lista para ver os detalhes.
      </Text>
    </View>
  );

  return (
    <View style={[styles.tela, { backgroundColor: tema.fundo }]}>
      <FlatList
        data={restaurantes}
        keyExtractor={(r) => r.id}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={mapa}
        renderItem={({ item, index }) => (
          <Aparecer indice={index}>
            <RestauranteCard restaurante={item} aoPressionar={() => setSelecionado(item)} />
          </Aparecer>
        )}
      />

      <RestauranteModal
        restaurante={selecionado}
        visivel={!!selecionado}
        aoFechar={() => setSelecionado(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  lista: { padding: 16 },
  titulo: { fontSize: 20, fontWeight: "800", marginBottom: 12 },
  mapa: { height: ALTURA_MAPA, borderWidth: 1, borderRadius: 16, overflow: "hidden" },
  via: { position: "absolute", opacity: 0.7 },
  viaH: { left: 0, right: 0, top: "38%", height: 6 },
  viaH2: { left: 0, right: 0, top: "70%", height: 6 },
  viaV: { top: 0, bottom: 0, left: "45%", width: 6 },
  pin: { position: "absolute", alignItems: "center", justifyContent: "center" },
  pinEmoji: { fontSize: 26 },
  legenda: { fontSize: 12.5, marginTop: 10, marginBottom: 18 }
});
