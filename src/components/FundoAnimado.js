import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View, Easing } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";

// Fundo minimalista: círculos translúcidos que sobem e descem em loop,
// dando movimento suave sem pesar. Fica atrás do conteúdo.
function Bolha({ cor, tamanho, esquerda, atraso, alcance }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 6000, delay: atraso, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration: 6000, easing: Easing.inOut(Easing.quad), useNativeDriver: true })
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [anim, atraso]);

  return (
    <Animated.View
      style={{
        position: "absolute",
        left: esquerda,
        width: tamanho,
        height: tamanho,
        borderRadius: tamanho / 2,
        backgroundColor: cor,
        opacity: 0.5,
        transform: [
          { translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [alcance, -alcance] }) }
        ]
      }}
    />
  );
}

Bolha.propTypes = {
  cor: PropTypes.string.isRequired,
  tamanho: PropTypes.number.isRequired,
  esquerda: PropTypes.number.isRequired,
  atraso: PropTypes.number.isRequired,
  alcance: PropTypes.number.isRequired
};

export default function FundoAnimado() {
  const { tema } = useTheme();
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Bolha cor={tema.primaria + "22"} tamanho={220} esquerda={-40} atraso={0} alcance={40} />
      <Bolha cor={tema.sucesso + "1f"} tamanho={160} esquerda={240} atraso={1500} alcance={30} />
      <Bolha cor={tema.primaria + "18"} tamanho={300} esquerda={120} atraso={800} alcance={50} />
    </View>
  );
}
