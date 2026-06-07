import { View, Text, FlatList, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";
import { categorias } from "../services/catalogService";
import CategoriaCard from "../components/CategoriaCard";
import FundoAnimado from "../components/FundoAnimado";
import Aparecer from "../components/Aparecer";

export default function HomeScreen({ navigation }) {
  const { tema } = useTheme();

  return (
    <View style={[styles.tela, { backgroundColor: tema.fundo }]}>
      <FundoAnimado />
      <FlatList
        data={categorias}
        keyExtractor={(item) => item.id}
        numColumns={2}
        contentContainerStyle={styles.lista}
        ListHeaderComponent={
          <Aparecer>
            <View>
              <Text style={[styles.titulo, { color: tema.texto }]}>O que vai pedir hoje?</Text>
              <Text style={[styles.sub, { color: tema.textoFraco }]}>Escolha uma categoria</Text>
            </View>
          </Aparecer>
        }
        renderItem={({ item, index }) => (
          <Aparecer indice={index} estilo={styles.celula}>
            <CategoriaCard
              categoria={item}
              aoPressionar={() => navigation.navigate("Produtos", { categoriaId: item.id, titulo: item.nome })}
            />
          </Aparecer>
        )}
      />
    </View>
  );
}

HomeScreen.propTypes = { navigation: PropTypes.object.isRequired };

const styles = StyleSheet.create({
  tela: { flex: 1 },
  lista: { padding: 10 },
  titulo: { fontSize: 23, fontWeight: "800", margin: 6 },
  sub: { fontSize: 14, marginHorizontal: 6, marginBottom: 12 },
  celula: { flex: 1 }
});
