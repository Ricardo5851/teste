import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import ProdutosScreen from "../screens/ProdutosScreen";
import DetalhesProdutoScreen from "../screens/DetalhesProdutoScreen";
import CarrinhoScreen from "../screens/CarrinhoScreen";
import CheckoutScreen from "../screens/CheckoutScreen";
import CarrinhoBotaoHeader from "../components/CarrinhoBotaoHeader";

const Stack = createNativeStackNavigator();

// Fluxo principal: catálogo -> produtos -> detalhes -> carrinho -> checkout.
export default function InicioStack() {
  return (
    <Stack.Navigator screenOptions={{ headerRight: () => <CarrinhoBotaoHeader /> }}>
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: "InfnetFood" }} />
      <Stack.Screen name="Produtos" component={ProdutosScreen} />
      <Stack.Screen name="DetalhesProduto" component={DetalhesProdutoScreen} options={{ title: "Detalhes" }} />
      <Stack.Screen name="Carrinho" component={CarrinhoScreen} options={{ title: "Carrinho" }} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: "Checkout" }} />
    </Stack.Navigator>
  );
}
