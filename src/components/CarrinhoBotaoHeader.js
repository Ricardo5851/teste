import { Text, TouchableOpacity, View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

// Ícone do carrinho com contador, usado no header da pilha de catálogo.
export default function CarrinhoBotaoHeader() {
  const navigation = useNavigation();
  const { quantidadeTotal } = useCart();
  const { tema } = useTheme();

  return (
    <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate("Carrinho")}>
      <Ionicons name="cart-outline" size={24} color={tema.texto} />
      {quantidadeTotal > 0 && (
        <View style={[styles.badge, { backgroundColor: tema.primaria }]}>
          <Text style={[styles.badgeTexto, { color: tema.primariaTexto }]}>{quantidadeTotal}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: { paddingHorizontal: 6, paddingVertical: 4 },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4
  },
  badgeTexto: { fontSize: 11, fontWeight: "800" }
});
