import { useState } from "react";
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import CampoTexto from "../components/CampoTexto";
import Botao from "../components/Botao";
import FundoAnimado from "../components/FundoAnimado";
import Aparecer from "../components/Aparecer";

export default function LoginScreen() {
  const { entrar } = useAuth();
  const { tema } = useTheme();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function aoEntrar() {
    try {
      setErro("");
      entrar(email, senha);
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <SafeAreaView style={[styles.tela, { backgroundColor: tema.fundo }]}>
      <FundoAnimado />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.centro}
      >
        <Aparecer>
          <View>
            <Text style={[styles.logo, { color: tema.primaria }]}>🍔 InfnetFood</Text>
            <Text style={[styles.sub, { color: tema.textoFraco }]}>Entre para fazer seu pedido</Text>

            <View style={styles.form}>
              <CampoTexto rotulo="E-mail" valor={email} aoMudar={setEmail} placeholder="voce@email.com" tipoTeclado="email-address" />
              <CampoTexto rotulo="Senha" valor={senha} aoMudar={setSenha} placeholder="••••••" segura />
              {erro ? <Text style={[styles.erro, { color: tema.erro }]}>{erro}</Text> : null}
              <Botao titulo="Entrar" aoPressionar={aoEntrar} />
              <Text style={[styles.dica, { color: tema.textoFraco }]}>
                Acesso de teste: admin@admin.com / admin123
              </Text>
            </View>
          </View>
        </Aparecer>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  centro: { flex: 1, justifyContent: "center", paddingHorizontal: 24 },
  logo: { fontSize: 34, fontWeight: "800", textAlign: "center" },
  sub: { fontSize: 15, textAlign: "center", marginTop: 6, marginBottom: 28 },
  form: { width: "100%" },
  erro: { fontSize: 13.5, marginBottom: 12 },
  dica: { fontSize: 12.5, textAlign: "center", marginTop: 18 }
});
