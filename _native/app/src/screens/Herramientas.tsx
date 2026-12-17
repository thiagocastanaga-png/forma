import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useStore } from "../store";
import { TOOLS } from "../tools";
import { H1, P, Small, hap } from "../ui/kit";
import { C, F, R } from "../theme";

export default function Herramientas() {
  const nav = useNavigation<any>(); const { toolDone } = useStore();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <H1>Herramientas</H1><P style={{ marginTop: 6 }}>Registros y ejercicios que te ayudan a cumplir tus pasos.</P>
        {TOOLS.map((t) => (
          <Pressable key={t.id} onPress={() => { hap("l"); nav.navigate("Herramienta", { id: t.id }); }} style={({ pressed }) => ({ flexDirection: "row", alignItems: "center", gap: 12, backgroundColor: C.surf, borderRadius: R, padding: 14, marginTop: 10, borderWidth: 1, borderColor: C.line, opacity: pressed ? 0.85 : 1 })}>
            <Text style={{ fontSize: 28 }}>{t.emoji}</Text>
            <View style={{ flex: 1 }}><Text style={{ fontFamily: F.bold, fontSize: 15.5, color: C.ink }}>{t.n}</Text><Small>{t.d}</Small></View>
            {toolDone(t.id) ? <Text style={{ color: C.sageD, fontFamily: F.bold }}>✓</Text> : null}
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
