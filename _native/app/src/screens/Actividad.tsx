import React, { useEffect, useRef, useState } from "react";
import { Animated, Easing, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import ACTS_JSON from "../data/acts.json";
import { useStore } from "../store";
import { mmss } from "../logic";
import { Bar, Btn, H1, H2, P, Small, hap } from "../ui/kit";
import { C, F } from "../theme";

type AStep = { t: string; d: string; s?: number; type?: string; ph?: string; opt?: boolean };
type Act = { t: string; note?: string; steps: AStep[] };
export const ACTS = ACTS_JSON as unknown as Record<string, Act>;
export const hasAct = (k?: string) => !!(k && ACTS[k] && ACTS[k].steps.length);

function Orb({ secs }: { secs: number }) {
  const sc = useRef(new Animated.Value(1)).current; const [txt, setTxt] = useState("Inhalá"); const t0 = useRef(Date.now()).current; const ph = useRef("");
  useEffect(() => {
    const id = setInterval(() => {
      const el = (Date.now() - t0) % 10000, p = el < 4000 ? "in" : "out";
      if (Date.now() - t0 > secs * 1000) { setTxt("Bien"); return; }
      if (p !== ph.current) { ph.current = p; setTxt(p === "in" ? "Inhalá" : "Soltá"); Animated.timing(sc, { toValue: p === "in" ? 1.35 : 1, duration: p === "in" ? 4000 : 6000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }).start(); hap("l"); }
    }, 250);
    return () => clearInterval(id);
  }, []);
  return <View style={{ alignItems: "center", marginVertical: 28, height: 190, justifyContent: "center" }}><Animated.View style={{ width: 130, height: 130, borderRadius: 65, backgroundColor: C.sage, alignItems: "center", justifyContent: "center", transform: [{ scale: sc }] }}><Text style={{ fontFamily: F.bold, fontSize: 17, color: C.ink }}>{txt}</Text></Animated.View></View>;
}

export default function Actividad() {
  const nav = useNavigation<any>(); const { id, key } = useRoute<any>().params as { id: string; key: string };
  const { markAct } = useStore();
  const A = ACTS[key]; const [i, setI] = useState(0); const [end, setEnd] = useState(0); const [now, setNow] = useState(Date.now()); const [txt, setTxt] = useState(""); const [fin, setFin] = useState(false);
  const st = A.steps[i], last = i === A.steps.length - 1;
  useEffect(() => { setEnd(st.s ? Date.now() + st.s * 1000 : 0); setTxt(""); }, [i]);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 250); return () => clearInterval(t); }, []);
  const rem = end ? end - now : 0, timeOk = !end || rem <= 0, inOk = st.type !== "input" || st.opt || txt.trim().length > 0;
  const next = () => { if (!last) return setI(i + 1); markAct(id, key); hap("ok"); setFin(true); };
  if (fin) return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, alignItems: "center", justifyContent: "center", padding: 28 }}>
      <Text style={{ fontSize: 64 }}>🔥</Text><H2 style={{ marginTop: 10 }}>¡Actividad completa!</H2>
      <P style={{ textAlign: "center", marginTop: 8 }}>{A.t} hecha de verdad. Ya podés completar tu paso.</P>
      <Btn kind="ink" style={{ alignSelf: "stretch", marginTop: 24 }} label="Volver al paso" onPress={() => nav.goBack()} />
    </SafeAreaView>
  );
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 20, paddingTop: 8 }}>
          <Text style={{ fontFamily: F.bold, fontSize: 16, color: C.ink, flex: 1 }}>{A.t}</Text>
          <Btn kind="ghost" label="Salir" style={{ paddingVertical: 6, paddingHorizontal: 14 }} onPress={() => nav.goBack()} />
        </View>
        <View style={{ paddingHorizontal: 20 }}><Bar pct={(i * 100) / A.steps.length} /></View>
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
          <Small>Paso {i + 1} de {A.steps.length}</Small>
          <H1 style={{ fontSize: 26, marginTop: 4 }}>{st.t}</H1>
          <P style={{ marginTop: 10 }}>{st.d}</P>
          {st.type === "breath" ? <Orb key={i} secs={st.s || 60} /> : null}
          {st.s ? <Text style={{ fontFamily: F.head, fontSize: 44, color: C.ink, textAlign: "center", marginVertical: 12 }}>{mmss(rem)}</Text> : null}
          {st.type === "input" ? <TextInput value={txt} onChangeText={setTxt} multiline maxLength={400} placeholder={st.ph || ""} placeholderTextColor="#9b968a" style={{ fontFamily: F.body, fontSize: 16, minHeight: 100, textAlignVertical: "top", backgroundColor: C.surf, borderWidth: 1, borderColor: C.line, borderRadius: 14, padding: 14, marginTop: 14, color: C.ink }} /> : null}
          {i === 0 && A.note ? <Small style={{ marginTop: 14 }}>{A.note}</Small> : null}
          <Btn style={{ marginTop: 24 }} label={last ? "Terminar" : "Siguiente"} disabled={!(timeOk && inOk)} onPress={next} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
