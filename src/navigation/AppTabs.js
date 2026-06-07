import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../context/ThemeContext";
import InicioStack from "./InicioStack";
import MapaScreen from "../screens/MapaScreen";
import PedidosScreen from "../screens/PedidosScreen";
import PerfilScreen from "../screens/PerfilScreen";
import ConfiguracoesScreen from "../screens/ConfiguracoesScreen";

const Tab = createBottomTabNavigator();

const ICONES = {
  Início: "home",
  Mapa: "map",
  Pedidos: "receipt",
  Perfil: "person",
  Configurações: "settings"
};

export default function AppTabs() {
  const { tema } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: tema.primaria,
        tabBarInactiveTintColor: tema.textoFraco,
        tabBarIcon: ({ color, size, focused }) => {
          const base = ICONES[route.name] || "ellipse";
          return <Ionicons name={focused ? base : `${base}-outline`} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Início" component={InicioStack} />
      <Tab.Screen name="Mapa" component={MapaScreen} options={{ headerShown: true }} />
      <Tab.Screen name="Pedidos" component={PedidosScreen} options={{ headerShown: true }} />
      <Tab.Screen name="Perfil" component={PerfilScreen} options={{ headerShown: true }} />
      <Tab.Screen name="Configurações" component={ConfiguracoesScreen} options={{ headerShown: true }} />
    </Tab.Navigator>
  );
}
