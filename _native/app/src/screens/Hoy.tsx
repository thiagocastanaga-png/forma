import React, { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { useStore } from "../store";
import { EMOJI, FRASES, PROG_BY_ID } from "../data";
import { count, doneToday, streak, whenOk } from "../logic";
import { Btn, Card, H1, H2, P, Small } from "../ui/kit";
import { C, F } from "../theme";
import { askNotif, notifGranted, scheduleDaily } from "../notifs";

export default function Hoy() {
  const nav = useNavigation<any>();
  const { s } = useStore();
  const d = new Date(), doy = Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 864e5);
  const quote = FRASES[doy % FRASES.length];
  const hr = d.getHours(), greet = hr < 6 ? "Buenas noches" : hr < 13 ? "Buen día" : hr < 20 ? "Buenas tardes" : "Buenas noches";
  const id = s.cur && PROG_BY_ID[s.cur] ? s.cur : null;
  const P_ = id ? PROG_BY_ID[id] : null, it = id ? s.items[id] : undefined, n = count(it);
  const fin = n >= 14, dn = doneToday(it);
  const [notif, setNotif] = useState<boolean | null>(null);
  useEffect(() => { notifGranted().then((g) => { setNotif(g); if (g) scheduleDaily(id); }); }, [id]);
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={["top"]}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <Text style={{ fontFamily: F.head, fontSize: 22, color: C.ink }}>forma<Text style={{ color: C.sageD }}>.</Text></Text>
        <H1 style={{ marginTop: 18 }}>{greet}, {s.name}</H1>
        {streak(it) > 0 ? <Small style={{ marginTop: 6 }}>🔥 {streak(it)} {streak(it) === 1 ? "día" : "días"} seguidos en tu programa</Small> : null}

        {P_ ? (
          <Card>
            <Small>{P_.n} · paso {Math.min(n + 1, 14)} de 14</Small>
            <H2 style={{ marginTop: 4, marginBottom: 12 }}>{fin ? "¡Terminaste el programa!" : dn ? "Listo por hoy ✓" : P_.days[n].t}</H2>
            {!dn && !fin && !whenOk(P_.days[n]) ? <Small style={{ marginBottom: 10 }}>{P_.days[n].when === "pm" ? "Esta noche, desde las 18:00." : "Mañana a la mañana, hasta las 14:00."}</Small> : null}
            <Btn label={fin ? "Ver programa" : dn ? "Ver programa" : "Hacer el paso"} kind={dn || fin ? "ghost" : "sage"} onPress={() => nav.navigate("Programa", { id })} />
          </Card>
        ) : (
          <Card>
            <H2>Elegí tu primer objetivo</H2>
            <P style={{ marginTop: 6, marginBottom: 12 }}>Un paso por día, guiado. El nivel 1 de cada objetivo es gratis.</P>
            <Btn label="Ver objetivos" onPress={() => nav.navigate("Objetivos")} />
          </Card>
        )}

        {P_ && notif === false ? (
          <Card style={{ backgroundColor: "#e4efe8", borderColor: "#e4efe8" }}>
            <Text style={{ fontFamily: F.bold, color: C.ink }}>🔔 Un aviso por día</Text>
            <Small style={{ marginTop: 4, marginBottom: 10 }}>Te avisamos a las {P_.reminder} para que no se te pase tu paso. Podés cambiarlo cuando quieras.</Small>
            <Btn kind="ink" label="Activar avisos" onPress={async () => { const ok = await askNotif(); setNotif(ok); if (ok) scheduleDaily(id); }} />
          </Card>
        ) : null}

        <Card dark>
          <Small style={{ color: "#b9b4a6" }}>Para hoy</Small>
          <Text style={{ fontFamily: F.head, fontSize: 19, color: C.bg, marginTop: 8, lineHeight: 26 }}>{quote}</Text>
        </Card>

        <Small style={{ marginTop: 22 }}>{Object.keys(s.items).length ? "Tus objetivos" : ""}</Small>
        {Object.keys(s.items).map((k) => PROG_BY_ID[k] && (
          <Card key={k} style={{ marginTop: 8, flexDirection: "row", alignItems: "center", gap: 12 }}>
            <Text style={{ fontSize: 26 }}>{EMOJI[k] || "🎯"}</Text>
            <View style={{ flex: 1 }}><Text style={{ fontFamily: F.bold, color: C.ink }}>{PROG_BY_ID[k].n}</Text><Small>{count(s.items[k])} de 14 pasos</Small></View>
            <Btn label="Abrir" kind="ghost" style={{ paddingVertical: 8, paddingHorizontal: 16 }} onPress={() => nav.navigate("Programa", { id: k })} />
          </Card>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
