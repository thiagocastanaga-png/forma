import React, { useState } from "react";
import { Alert, ScrollView, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useStore } from "../store";
import { count, xpOf } from "../logic";
import { Btn, Card, H1, H2, P, Small } from "../ui/kit";
import { C, F } from "../theme";

export default function Perfil() {
  const { s, rename, reset, isPro, toggleDevPro } = useStore();
  const [name, setName] = useState(s.name || "");
  const steps = Object.keys(s.items).reduce((a, k) => a + count(s.items[k]), 0);
  const xp = Object.keys(s.items).reduce((a, k) => a + xpOf(count(s.items[k])), 0);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
        <H1>Perfil</H1>
        <Card><H2>{s.name}</H2><P style={{ marginTop: 6 }}>{steps} pasos hechos · {xp} XP</P><Small style={{ marginTop: 4 }}>{isPro ? "Forma Pro activo" : "Plan gratis · nivel 1 de cada objetivo"}</Small></Card>
        <Card>
          <Text style={{ fontFamily: F.bold, color: C.ink }}>Tu nombre</Text>
          <TextInput value={name} onChangeText={setName} maxLength={30} style={{ fontFamily: F.body, fontSize: 16, borderWidth: 1, borderColor: C.line, borderRadius: 14, padding: 12, marginTop: 8, color: C.ink }} />
          <Btn style={{ marginTop: 12 }} label="Guardar" kind="ink" onPress={() => name.trim().length >= 2 && rename(name)} />
        </Card>
        {__DEV__ ? <Card><Small>Solo en desarrollo</Small><Btn style={{ marginTop: 8 }} kind="ghost" label={s.devPro ? "Quitar Pro simulado" : "Simular Forma Pro"} onPress={toggleDevPro} /></Card> : null}
        <Card>
          <Text style={{ fontFamily: F.bold, color: C.ink }}>Borrar mis datos</Text>
          <Small style={{ marginTop: 4 }}>Borra todo tu progreso de este teléfono.</Small>
          <Btn style={{ marginTop: 12 }} kind="ghost" label="Borrar todo" onPress={() => Alert.alert("¿Borrar todo?", "No se puede deshacer.", [{ text: "Cancelar", style: "cancel" }, { text: "Borrar", style: "destructive", onPress: reset }])} />
        </Card>
        <Small style={{ marginTop: 20 }}>Forma es una guía de organización y hábitos. No reemplaza a un profesional de la salud.</Small>
      </ScrollView>
    </SafeAreaView>
  );
}
