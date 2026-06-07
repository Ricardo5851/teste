import { Image, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";

// Foto padrão de usuário (imagem local).
export default function Avatar({ fonte, tamanho = 96 }) {
  const { tema } = useTheme();
  return (
    <Image
      source={fonte}
      style={[
        styles.img,
        { width: tamanho, height: tamanho, borderRadius: tamanho / 2, borderColor: tema.primaria }
      ]}
    />
  );
}

Avatar.propTypes = {
  fonte: PropTypes.number.isRequired,
  tamanho: PropTypes.number
};

const styles = StyleSheet.create({ img: { borderWidth: 3 } });
