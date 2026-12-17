import React, { useState } from "react";
import { KeyboardAvoidingView, Modal, Platform, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useStore } from "../store";
import { CHEERS, PROG_BY_ID } from "../data";
import { count, doneToday, whenOk, whenTxt } from "../logic";
import { Btn, Card, H1, H2, P, Small, hap } from "../ui/kit";
import { FieldView } from "../ui/Fields";
import { C, F } from "../theme";

export default function Paso() {
  const nav = useNavigation<any>(); const { id } = useRoute<any>().params as { id: string };
  const { s, draft, startTimer, markAct, submit, can } = useStore();
  const Pg = PROG_BY_ID[id]; const it = s.items[id]; const n = count(it); const [msg, setMsg] = useState(""); const [cel, setCel] = useState<number | null>(null);
  if (!it) return null;
  if (n >= 14) return <SafeAreaView style={{ flex: 1, backgroundColor: C.bg, padding: 24 }}><H1>Programa completo</H1><Btn style={{ marginTop: 20 }} label="Volver" onPress={() => nav.goBack()} /></SafeAreaView>;
  const st = Pg.days[n], dn = doneToday(it), ok = whenOk(st), set = (k: string, v: any) => { setMsg(""); draft(id, k, v); };
  const enter = () => { const r = submit(id); if (!r.ok) { hap("m"); setMsg(r.msg || ""); } else { hap("ok"); setCel(n); } };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={["bottom"]}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }} keyboardVerticalOffset={90}>
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 60 }} keyboardShouldPersistTaps="handled">
          <Small>{Pg.n} · paso {n + 1} de 14</Small>
          <H1 style={{ marginTop: 4, fontSize: 26 }}>{st.t}</H1>
          <Card><Text style={{ fontFamily: F.bold, color: C.ink }}>👉 Qué hacer</Text><P style={{ marginTop: 6 }}>{st.a}</P></Card>
          <Card style={{ backgroundColor: "#e4efe8", borderColor: "#e4efe8" }}><Text style={{ fontFamily: F.bold, color: C.ink }}>💡 Por qué importa</Text><P style={{ marginTop: 6 }}>{st.w}</P></Card>

          {dn ? <Card><H2>Listo por hoy ✓</H2><P style={{ marginTop: 6 }}>El próximo paso se habilita mañana.</P></Card> : !ok ? <Card><Small>{whenTxt(st)}</Small></Card> : (
            <>
              {Pg.log && Pg.log.length ? <><Text style={{ fontFamily: F.bold, fontSize: 12, color: C.muted, marginTop: 22, letterSpacing: 1 }}>TU REGISTRO DE HOY</Text>
                {Pg.log.map((f, i) => <FieldView progId={id} key={"L" + i} f={f} k={"L" + i} it={it} set={set} startTimer={(sec) => startTimer(id, sec)} markAct={(a) => markAct(id, a)} />)}</> : null}
              {st.f && st.f.length ? <><Text style={{ fontFamily: F.bold, fontSize: 12, color: C.muted, marginTop: 22, letterSpacing: 1 }}>TU PASO</Text>
                {st.f.map((f, i) => <FieldView progId={id} key={"F" + i} f={f} k={"F" + i} it={it} set={set} startTimer={(sec) => startTimer(id, sec)} markAct={(a) => markAct(id, a)} />)}</> : null}
              {msg ? <Text style={{ color: C.err, fontFamily: F.body, marginTop: 16 }}>{msg}</Text> : null}
              <Btn style={{ marginTop: 22 }} label="Completar el paso" onPress={enter} disabled={!can(id)} />
              <Small style={{ marginTop: 10 }}>El paso solo cuenta si lo completás de verdad.</Small>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
      <Modal visible={cel !== null} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.55)", alignItems: "center", justifyContent: "center", padding: 24 }}>
          <View style={{ backgroundColor: C.bg, borderRadius: 24, padding: 26, width: "100%", alignItems: "center" }}>
            <Text style={{ fontSize: 56 }}>🎉</Text>
            <H2 style={{ marginTop: 8, textAlign: "center" }}>Paso {(cel ?? 0) + 1} completo</H2>
            <P style={{ textAlign: "center", marginTop: 8 }}>{CHEERS[(cel ?? 0) % CHEERS.length]}</P>
            <Btn style={{ marginTop: 20, alignSelf: "stretch" }} kind="ink" label="Seguir" onPress={() => { setCel(null); nav.goBack(); }} />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
