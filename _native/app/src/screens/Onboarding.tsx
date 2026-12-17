import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useStore } from "../store";
import { Btn, H1, P, Small } from "../ui/kit";
import { C, F } from "../theme";

export default function Onboarding() {
  const { register } = useStore();
  const [name, setName] = useState("");
  const [ok, setOk] = useState(false);
  const [err, setErr] = useState("");
  const go = () => { if (name.trim().length < 2) return setErr("Contanos cómo te llamás."); if (!ok) return setErr("Tenés que aceptar los términos para seguir."); register(name); };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={{ padding: 24, flexGrow: 1, justifyContent: "center" }} keyboardShouldPersistTaps="handled">
          <Text style={{ fontFamily: F.head, fontSize: 34, color: C.ink, letterSpacing: -1 }}>forma<Text style={{ color: C.sageD }}>.</Text></Text>
          <H1 style={{ marginTop: 28 }}>Dale forma a la vida que querés</H1>
          <P style={{ marginTop: 12 }}>Un paso chico por día, guiado, para dormir mejor, calmarte, estudiar, rendir en tu deporte y más.</P>
          <Text style={{ fontFamily: F.bold, fontSize: 14, marginTop: 28, color: C.ink }}>¿Cómo te llamás?</Text>
          <TextInput value={name} onChangeText={(v) => { setName(v); setErr(""); }} placeholder="Tu nombre" placeholderTextColor="#9b968a" autoCapitalize="words" maxLength={30}
            style={{ fontFamily: F.body, fontSize: 17, backgroundColor: C.surf, borderWidth: 1, borderColor: C.line, borderRadius: 14, padding: 14, marginTop: 8, color: C.ink }} />
          <Pressable onPress={() => setOk(!ok)} style={{ flexDirection: "row", gap: 12, alignItems: "center", marginTop: 18 }}>
            <View style={{ width: 24, height: 24, borderRadius: 7, borderWidth: 2, borderColor: C.ink, backgroundColor: ok ? C.ink : "transparent", alignItems: "center", justifyContent: "center" }}>{ok ? <Text style={{ color: C.bg }}>✓</Text> : null}</View>
            <Small style={{ flex: 1 }}>Acepto los términos y la política de privacidad de formargentina.com.</Small>
          </Pressable>
          {err ? <Text style={{ color: C.err, fontFamily: F.body, marginTop: 12 }}>{err}</Text> : null}
          <Btn label="Empezar" kind="ink" onPress={go} style={{ marginTop: 22 }} />
          <Small style={{ marginTop: 14 }}>Tu progreso se guarda en este teléfono.</Small>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
