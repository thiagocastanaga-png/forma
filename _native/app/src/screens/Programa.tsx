import React from "react";
import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useStore } from "../store";
import { EMOJI, LEVELS, PROG_BY_ID } from "../data";
import { count, doneToday, levelOf, whenOk, xpOf } from "../logic";
import { Bar, Btn, Card, H1, H2, P, Small } from "../ui/kit";
import { C, F, R } from "../theme";

export default function Programa() {
  const nav = useNavigation<any>(); const { id } = useRoute<any>().params as { id: string };
  const { s, can, start, isPro } = useStore();
  const Pg = PROG_BY_ID[id]; const it = s.items[id]; const n = count(it); const started = !!it;
  const cur = levelOf(Math.min(n, 13)), L = LEVELS[cur];
  const inL = Math.max(0, Math.min(n, L.t + 1) - L.f), tot = L.t - L.f + 1;
  const dn = doneToday(it), fin = n >= 14, locked = !fin && !can(id);
  const go = () => { start(id); nav.navigate("Paso", { id }); };
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={["bottom"]}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <Text style={{ fontSize: 44 }}>{EMOJI[id] || "🎯"}</Text>
        <H1 style={{ marginTop: 6 }}>{Pg.n}</H1>
        <P style={{ marginTop: 8 }}>{Pg.intro}</P>
        {started ? (
          <Card>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
              <Text style={{ fontFamily: F.bold, color: C.ink }}>Nivel {cur + 1} de 5 · {L.n}</Text>
              <Text style={{ fontFamily: F.bold, color: C.sageD }}>{xpOf(n)} XP</Text>
            </View>
            <Bar pct={(inL * 100) / tot} />
            <Small style={{ marginTop: 6 }}>{inL} de {tot} pasos del nivel · {n} de 14 en total</Small>
          </Card>
        ) : null}

        {fin ? <Card style={{ backgroundColor: C.sage }}><H2>¡Terminaste «{Pg.n}»!</H2><P style={{ marginTop: 6 }}>14 pasos hechos. Mirá tu camino abajo y elegí otro objetivo cuando quieras.</P></Card>
          : locked ? <Card dark><Text style={{ fontFamily: F.head, fontSize: 18, color: C.bg }}>Nivel 1 gratis completo ✨</Text><Text style={{ fontFamily: F.body, color: "#cfcabb", marginTop: 6 }}>Seguí con el nivel 2 y los siguientes en Forma Pro. La suscripción llega con el lanzamiento en las tiendas.</Text></Card>
          : <Btn style={{ marginTop: 16 }} kind={dn ? "ghost" : "sage"} label={dn ? "Hecho por hoy ✓ Ver paso" : !started ? "Empezar el paso 1" : whenOk(Pg.days[n]) ? `Hacer el paso ${n + 1}` : `Ver el paso ${n + 1}`} onPress={go} />}

        {LEVELS.map((lv, i) => {
          const done = n > lv.t, now = started && !done && i === cur;
          return (
            <View key={i} style={{ backgroundColor: done ? "#e4efe8" : C.surf, borderRadius: R, padding: 14, marginTop: 14, borderWidth: now ? 2 : 1, borderColor: now ? C.sageD : C.line, opacity: !done && !now && started ? 0.75 : 1 }}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <Text style={{ fontSize: 22 }}>{done ? "✓" : lv.e}</Text>
                <View style={{ flex: 1 }}><Text style={{ fontFamily: F.bold, color: C.ink }}>Nivel {i + 1} · {lv.n}</Text><Small>{lv.g}</Small></View>
                {now ? <Text style={{ fontFamily: F.bold, fontSize: 12, color: C.sageD }}>ESTÁS ACÁ</Text> : null}
              </View>
              {Pg.days.slice(lv.f, lv.t + 1).map((d, k) => { const idx = lv.f + k; const ok = idx < n; return (
                <Text key={idx} style={{ fontFamily: idx === n && started ? F.bold : F.body, fontSize: 14.5, color: ok ? C.sageD : C.ink, marginTop: 8 }}>{ok ? "✓ " : `${idx + 1}. `}{d.t}</Text>); })}
            </View>
          );
        })}
        {Pg.note ? <Small style={{ marginTop: 18 }}>{Pg.note}</Small> : null}
      </ScrollView>
    </SafeAreaView>
  );
}
