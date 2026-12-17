import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useStore } from "../store";
import { EMOJI, PROGRAMS } from "../data";
import { count } from "../logic";
import { Bar, H1, P, Small, hap } from "../ui/kit";
import { C, F, R } from "../theme";

export default function Objetivos() {
  const nav = useNavigation<any>();
  const { s } = useStore();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <H1>Objetivos</H1>
        <P style={{ marginTop: 6 }}>Elegí uno. 14 pasos, uno por día, hechos dentro de la app.</P>
        {PROGRAMS.map((p) => { const n = count(s.items[p.id]); return (
          <Pressable key={p.id} onPress={() => { hap("l"); nav.navigate("Programa", { id: p.id }); }}
            style={({ pressed }) => ({ backgroundColor: C.surf, borderRadius: R, padding: 16, marginTop: 12, borderWidth: 1, borderColor: C.line, opacity: pressed ? 0.85 : 1 })}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 12 }}>
              <Text style={{ fontSize: 30 }}>{EMOJI[p.id] || "🎯"}</Text>
              <View style={{ flex: 1 }}>
                <Text style={{ fontFamily: F.head, fontSize: 17, color: C.ink }}>{p.n}</Text>
                <Small>{p.tag}{n ? ` · ${n} de 14` : " · 14 pasos"}</Small>
              </View>
              <Text style={{ fontFamily: F.bold, fontSize: 22, color: C.muted }}>›</Text>
            </View>
            {n > 0 ? <Bar pct={(n / 14) * 100} /> : null}
          </Pressable>); })}
      </ScrollView>
    </SafeAreaView>
  );
}
