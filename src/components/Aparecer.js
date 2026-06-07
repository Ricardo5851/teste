import { useEffect, useRef } from "react";
import { Animated } from "react-native";
import PropTypes from "prop-types";

// Envolve qualquer conteúdo e o anima ao montar (surge subindo levemente).
// `indice` aplica um pequeno atraso em cascata para listas.
export default function Aparecer({ children, indice = 0, estilo }) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: 1,
      duration: 420,
      delay: indice * 80,
      useNativeDriver: true
    }).start();
  }, [anim, indice]);

  return (
    <Animated.View
      style={[
        estilo,
        {
          opacity: anim,
          transform: [
            { translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }
          ]
        }
      ]}
    >
      {children}
    </Animated.View>
  );
}

Aparecer.propTypes = {
  children: PropTypes.node.isRequired,
  indice: PropTypes.number,
  estilo: PropTypes.oneOfType([PropTypes.object, PropTypes.array])
};
