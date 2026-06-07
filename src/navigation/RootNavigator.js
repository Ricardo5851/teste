import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import LoginScreen from "../screens/LoginScreen";
import AppTabs from "./AppTabs";

const Stack = createNativeStackNavigator();

// Divide o app em área pública (Login) e área logada (abas),
// alternando conforme o estado de autenticação.
export default function RootNavigator() {
  const { usuario } = useAuth();
  const { navegacao } = useTheme();

  return (
    <NavigationContainer theme={navegacao}>
      {usuario ? (
        <AppTabs />
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}
