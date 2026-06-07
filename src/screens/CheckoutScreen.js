import { useRef, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { usePedidos } from "../context/PedidosContext";
import { buscarEnderecoPorCep } from "../services/cepService";
import { notificar } from "../services/notificacoesService";
import { moeda } from "../utils/formato";
import CampoTexto from "../components/CampoTexto";
import Botao from "../components/Botao";

const PAGAMENTOS = ["Pix", "Cartão de crédito", "Dinheiro"];

export default function CheckoutScreen({ navigation }) {
  const { tema } = useTheme();
  const { itens, total, limpar } = useCart();
  const { criarPedido } = usePedidos();

  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [numero, setNumero] = useState("");
  const [pagamento, setPagamento] = useState("");
  const [erro, setErro] = useState("");
  const [buscando, setBuscando] = useState(false);

  const sucesso = useRef(new Animated.Value(0)).current;

  async function aoBuscarCep() {
    setErro("");
    setBuscando(true);
    try {
      const dados = await buscarEnderecoPorCep(cep);
      setEndereco(dados);
    } catch (e) {
      setEndereco(null);
      setErro(e.message);
    } finally {
      setBuscando(false);
    }
  }

  function aoConfirmar() {
    // Validação básica: apenas garante que os campos obrigatórios não estão vazios.
    if (!endereco || !endereco.logradouro) {
      setErro("Busque um CEP válido para o endereço.");
      return;
    }
    if (!numero.trim()) {
      setErro("Informe o número do endereço.");
      return;
    }
    if (!pagamento) {
      setErro("Selecione um método de pagamento.");
      return;
    }

    const enderecoCompleto = `${endereco.logradouro}, ${numero} - ${endereco.bairro}, ${endereco.cidade}/${endereco.uf}`;
    criarPedido({ itens, total, endereco: enderecoCompleto, pagamento });
    notificar("Pedido confirmado", "Seu pedido entrou em preparo. Acompanhe pelo app.");
    limpar();

    // Feedback visual de confirmação antes de ir para os pedidos.
    Animated.timing(sucesso, { toValue: 1, duration: 250, useNativeDriver: true }).start(() => {
      setTimeout(() => navigation.navigate("Pedidos"), 900);
    });
  }

  if (itens.length === 0) {
    return (
      <View style={[styles.vazio, { backgroundColor: tema.fundo }]}>
        <Text style={[styles.vazioTexto, { color: tema.textoFraco }]}>
          Não há itens para finalizar.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.tela, { backgroundColor: tema.fundo }]} contentContainerStyle={styles.conteudo}>
      <Text style={[styles.secao, { color: tema.texto }]}>Endereço de entrega</Text>

      <View style={styles.cepLinha}>
        <View style={styles.cepCampo}>
          <CampoTexto
            rotulo="CEP"
            valor={cep}
            aoMudar={setCep}
            placeholder="00000000"
            tipoTeclado="numeric"
          />
        </View>
        <View style={styles.cepBotao}>
          <Botao titulo={buscando ? "..." : "Buscar"} aoPressionar={aoBuscarCep} variante="secundario" />
        </View>
      </View>

      {endereco && (
        <Text style={[styles.endereco, { color: tema.textoFraco }]}>
          {endereco.logradouro}, {endereco.bairro} - {endereco.cidade}/{endereco.uf}
        </Text>
      )}

      <CampoTexto rotulo="Número" valor={numero} aoMudar={setNumero} placeholder="123" tipoTeclado="numeric" />

      <Text style={[styles.secao, { color: tema.texto }]}>Pagamento</Text>
      <View style={styles.chips}>
        {PAGAMENTOS.map((p) => {
          const ativo = pagamento === p;
          return (
            <TouchableOpacity
              key={p}
              onPress={() => setPagamento(p)}
              style={[
                styles.chip,
                { borderColor: ativo ? tema.primaria : tema.borda, backgroundColor: ativo ? tema.primaria : "transparent" }
              ]}
            >
              <Text style={{ color: ativo ? tema.primariaTexto : tema.texto, fontWeight: "700", fontSize: 13 }}>
                {p}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={[styles.resumo, { borderColor: tema.borda }]}>
        <Text style={[styles.resumoRotulo, { color: tema.textoFraco }]}>Total do pedido</Text>
        <Text style={[styles.resumoValor, { color: tema.texto }]}>{moeda(total)}</Text>
      </View>

      {erro ? <Text style={[styles.erro, { color: tema.erro }]}>{erro}</Text> : null}

      <Botao titulo="Confirmar pedido" aoPressionar={aoConfirmar} />

      <Animated.View
        pointerEvents="none"
        style={[styles.sucesso, { backgroundColor: tema.sucesso, opacity: sucesso }]}
      >
        <Text style={styles.sucessoTexto}>✓ Pedido confirmado!</Text>
      </Animated.View>
    </ScrollView>
  );
}

CheckoutScreen.propTypes = { navigation: PropTypes.object.isRequired };

const styles = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { padding: 20 },
  secao: { fontSize: 16, fontWeight: "800", marginBottom: 12, marginTop: 8 },
  cepLinha: { flexDirection: "row", alignItems: "flex-start" },
  cepCampo: { flex: 1 },
  cepBotao: { marginLeft: 10, marginTop: 26 },
  endereco: { fontSize: 13.5, marginBottom: 16 },
  chips: { flexDirection: "row", flexWrap: "wrap", marginBottom: 8 },
  chip: { borderWidth: 1.5, borderRadius: 999, paddingVertical: 9, paddingHorizontal: 16, marginRight: 8, marginBottom: 8 },
  resumo: { flexDirection: "row", justifyContent: "space-between", borderTopWidth: 1, borderBottomWidth: 1, paddingVertical: 16, marginVertical: 18 },
  resumoRotulo: { fontSize: 15 },
  resumoValor: { fontSize: 20, fontWeight: "800" },
  erro: { fontSize: 13.5, marginBottom: 12 },
  sucesso: { marginTop: 18, padding: 16, borderRadius: 12, alignItems: "center" },
  sucessoTexto: { color: "#fff", fontWeight: "800", fontSize: 16 },
  vazio: { flex: 1, alignItems: "center", justifyContent: "center" },
  vazioTexto: { fontSize: 16 }
});
