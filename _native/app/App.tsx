import React from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useFonts, Inter_400Regular, Inter_700Bold } from "@expo-google-fonts/inter";
import { Montserrat_800ExtraBold } from "@expo-google-fonts/montserrat";
import { StoreProvider, useStore } from "./src/store";
import { C, F } from "./src/theme";
import Onboarding from "./src/screens/Onboarding";
import Hoy from "./src/screens/Hoy";
import Objetivos from "./src/screens/Objetivos";
import Perfil from "./src/screens/Perfil";
import Programa from "./src/screens/Programa";
import Paso from "./src/screens/Paso";
import Actividad from "./src/screens/Actividad";
import Herramientas from "./src/screens/Herramientas";
import Herramienta from "./src/screens/Herramienta";


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: C.bg, card: C.bg, text: C.ink, border: C.line, primary: C.ink } };

function Tabs() {
  const icon = (e: string) => ({ focused }: { focused: boolean }) => <Text style={{ fontSize: 22, opacity: focused ? 1 : 0.5 }}>{e}</Text>;
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, tabBarActiveTintColor: C.ink, tabBarInactiveTintColor: C.muted, tabBarLabelStyle: { fontFamily: F.bold, fontSize: 12 }, tabBarStyle: { backgroundColor: C.bg, borderTopColor: C.line } }}>
      <Tab.Screen name="Hoy" component={Hoy} options={{ tabBarIcon: icon("☀️") }} />
      <Tab.Screen name="Objetivos" component={Objetivos} options={{ tabBarIcon: icon("🎯") }} />
      <Tab.Screen name="Herramientas" component={Herramientas} options={{ tabBarIcon: icon("🧰") }} />
      <Tab.Screen name="Perfil" component={Perfil} options={{ tabBarIcon: icon("👤") }} />
    </Tab.Navigator>
  );
}

function Root() {
  const { s, ready } = useStore();
  if (!ready) return <View style={{ flex: 1, backgroundColor: C.bg, alignItems: "center", justifyContent: "center" }}><ActivityIndicator color={C.ink} /></View>;
  if (!s.name) return <Onboarding />;
  return (
    <NavigationContainer theme={theme}>
      <Stack.Navigator screenOptions={{ headerTintColor: C.ink, headerTitleStyle: { fontFamily: F.bold }, headerBackTitle: "Atrás" }}>
        <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
        <Stack.Screen name="Programa" component={Programa} options={{ title: "" , headerShadowVisible: false }} />
        <Stack.Screen name="Paso" component={Paso} options={{ title: "Tu paso", headerShadowVisible: false }} />
        <Stack.Screen name="Herramienta" component={Herramienta} options={{ title: "", headerShadowVisible: false }} />
        <Stack.Screen name="Actividad" component={Actividad} options={{ headerShown: false, presentation: "fullScreenModal" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  const [ok] = useFonts({ Inter_400Regular, Inter_700Bold, Montserrat_800ExtraBold });
  if (!ok) return <View style={{ flex: 1, backgroundColor: C.bg }} />;
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <StoreProvider><Root /></StoreProvider>
    </SafeAreaProvider>
  );
}
