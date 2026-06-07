import { useLayoutEffect } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";
import { produtosPorCategoria } from "../services/catalogService";
import ProdutoCard from "../components/ProdutoCard";
import Aparecer from "../components/Aparecer";

export default function ProdutosScreen({ navigation, route }) {
  const { tema } = useTheme();
  const { categoriaId, titulo } = route.params;
  const lista = produtosPorCategoria(categoriaId);

  // Usa o nome da categoria como título da tela.
  useLayoutEffect(() => {
    navigation.setOptions({ title: titulo });
  }, [navigation, titulo]);

  return (
    <View style={[styles.tela, { backgroundColor: tema.fundo }]}>
      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item, index }) => (
          <Aparecer indice={index}>
            <ProdutoCard
              produto={item}
              aoPressionar={() => navigation.navigate("DetalhesProduto", { produtoId: item.id })}
            />
          </Aparecer>
        )}
      />
    </View>
  );
}

ProdutosScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  route: PropTypes.object.isRequired
};

const styles = StyleSheet.create({
  tela: { flex: 1 },
  lista: { padding: 16 }
});
