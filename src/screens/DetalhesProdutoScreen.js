import { useRef, useState } from "react";
import { View, Text, Image, StyleSheet, ScrollView, Animated } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { produtos } from "../services/catalogService";
import { moeda } from "../utils/formato";
import ContadorQuantidade from "../components/ContadorQuantidade";
import Botao from "../components/Botao";

export default function DetalhesProdutoScreen({ route }) {
  const { tema } = useTheme();
  const { adicionar } = useCart();
  const { produtoId } = route.params;
  const produto = produtos.find((p) => p.id === produtoId);

  const [quantidade, setQuantidade] = useState(1);
  const opacidade = useRef(new Animated.Value(0)).current;

  // Feedback visual: o aviso surge e desaparece ao adicionar ao carrinho.
  function aoAdicionar() {
    adicionar(produto, quantidade);
    opacidade.setValue(0);
    Animated.sequence([
      Animated.timing(opacidade, { toValue: 1, duration: 180, useNativeDriver: true }),
      Animated.delay(900),
      Animated.timing(opacidade, { toValue: 0, duration: 350, useNativeDriver: true })
    ]).start();
  }

  return (
    <ScrollView style={[styles.tela, { backgroundColor: tema.fundo }]}>
      <Image source={produto.imagem} style={styles.imagem} resizeMode="cover" />

      <View style={styles.corpo}>
        <Text style={[styles.nome, { color: tema.texto }]}>{produto.nome}</Text>
        <Text style={[styles.desc, { color: tema.textoFraco }]}>{produto.descricao}</Text>
        <Text style={[styles.preco, { color: tema.primaria }]}>{moeda(produto.preco)}</Text>

        <Text style={[styles.rotulo, { color: tema.texto }]}>Quantidade</Text>
        <ContadorQuantidade valor={quantidade} aoMudar={setQuantidade} />

        <View style={styles.acao}>
          <Botao titulo={`Adicionar · ${moeda(produto.preco * quantidade)}`} aoPressionar={aoAdicionar} />
        </View>

        <Animated.View
          pointerEvents="none"
          style={[styles.aviso, { backgroundColor: tema.sucesso, opacity: opacidade }]}
        >
          <Text style={styles.avisoTexto}>Adicionado ao carrinho!</Text>
        </Animated.View>
      </View>
    </ScrollView>
  );
}

DetalhesProdutoScreen.propTypes = { route: PropTypes.object.isRequired };

const styles = StyleSheet.create({
  tela: { flex: 1 },
  imagem: { width: "100%", height: 240 },
  corpo: { padding: 20 },
  nome: { fontSize: 22, fontWeight: "800" },
  desc: { fontSize: 15, lineHeight: 22, marginTop: 8 },
  preco: { fontSize: 22, fontWeight: "800", marginTop: 14 },
  rotulo: { fontSize: 14, fontWeight: "700", marginTop: 22, marginBottom: 10 },
  acao: { marginTop: 26 },
  aviso: { marginTop: 18, padding: 14, borderRadius: 12, alignItems: "center" },
  avisoTexto: { color: "#fff", fontWeight: "700", fontSize: 14 }
});
