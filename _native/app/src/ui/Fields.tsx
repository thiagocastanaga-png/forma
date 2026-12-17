import React, { useEffect, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { Field } from "../data";
import { Item, mmss } from "../logic";
import { C, F, R } from "../theme";
import { useNavigation } from "@react-navigation/native";
import { Btn, Small, hap } from "./kit";
import { hasAct } from "../screens/Actividad";
import { TOOL_BY_ID } from "../tools";
import { useStore } from "../store";

const inp = { fontFamily: F.body, fontSize: 16, color: C.ink, backgroundColor: C.surf, borderWidth: 1, borderColor: C.line, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, marginTop: 6 } as const;
const Label = ({ t }: { t?: string }) => (t ? <Text style={{ fontFamily: F.bold, fontSize: 14, color: C.ink, marginTop: 14 }}>{t}</Text> : null);

export function FieldView({ f, k, it, set, startTimer, markAct, progId }: { progId?: string; f: Field; k: string; it: Item; set: (key: string, v: any) => void; startTimer: (s: number) => void; markAct: (a: string) => void }) {
  const d = it.dr || {};
  const nav = useNavigation<any>();
  const { toolDone } = useStore();
  const [, tick] = useState(0);
  useEffect(() => { if (f.k !== "timer") return; const t = setInterval(() => tick((x) => x + 1), 1000); return () => clearInterval(t); }, [f.k]);

  if (f.k === "text") return <><Label t={f.l} /><TextInput style={[inp, { minHeight: 64, textAlignVertical: "top" }]} multiline maxLength={300} placeholder={f.ph || ""} placeholderTextColor="#9b968a" value={String(d[k] ?? "")} onChangeText={(v) => set(k, v)} /></>;
  if (f.k === "list") return <><Label t={f.l} />{Array.from({ length: f.n || 0 }).map((_, i) => <TextInput key={i} style={inp} maxLength={80} placeholder={f.ph || ""} placeholderTextColor="#9b968a" value={String(d[k + "_" + i] ?? "")} onChangeText={(v) => set(k + "_" + i, v)} />)}</>;
  if (f.k === "choice") return (
    <><Label t={f.l} /><View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
      {(f.o || []).map((o, i) => { const on = String(d[k]) === String(i); return (
        <Pressable key={i} onPress={() => { hap("l"); set(k, i); }} style={{ backgroundColor: on ? C.ink : C.chip, borderRadius: 999, paddingVertical: 10, paddingHorizontal: 14 }}>
          <Text style={{ fontFamily: F.bold, fontSize: 14, color: on ? C.bg : C.ink }}>{o}</Text></Pressable>); })}
    </View></>
  );
  if (f.k === "time") return <><Label t={f.l} /><TextInput style={inp} keyboardType="numbers-and-punctuation" maxLength={5} placeholder="21:30" placeholderTextColor="#9b968a" value={String(d[k] ?? "")} onChangeText={(v) => { const dg = v.replace(/[^0-9]/g, "").slice(0, 4); set(k, dg.length >= 3 ? dg.slice(0, 2) + ":" + dg.slice(2) : dg); }} /></>;
  if (f.k === "num") return <><Label t={f.l} /><View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}><TextInput style={[inp, { flex: 1 }]} keyboardType="numeric" value={String(d[k] ?? "")} onChangeText={(v) => set(k, v.replace(/[^0-9.,]/g, ""))} />{f.u ? <Small>{f.u}</Small> : null}</View></>;
  if (f.k === "check") return (
    <><Label t={f.l} />{(f.o || []).map((o, i) => { const on = d[k + "_" + i] === 1; return (
      <Pressable key={i} onPress={() => { hap("l"); set(k + "_" + i, on ? 0 : 1); }} style={{ flexDirection: "row", alignItems: "center", gap: 12, paddingVertical: 10 }}>
        <View style={{ width: 24, height: 24, borderRadius: 7, borderWidth: 2, borderColor: C.ink, backgroundColor: on ? C.ink : "transparent", alignItems: "center", justifyContent: "center" }}>{on ? <Text style={{ color: C.bg, fontSize: 14 }}>✓</Text> : null}</View>
        <Text style={{ flex: 1, fontFamily: F.body, fontSize: 15.5, color: C.ink }}>{o}</Text></Pressable>); })}</>
  );
  if (f.k === "timer") {
    const tm = it.st && it.st.tm, run = !!tm && Date.now() < tm.end, fin = !!tm && !run;
    return (
      <View style={{ backgroundColor: C.chip, borderRadius: R, padding: 14, marginTop: 14 }}>
        <Text style={{ fontFamily: F.bold, fontSize: 15, color: C.ink }}>{f.l}</Text>
        {fin ? <Text style={{ fontFamily: F.bold, color: C.sageD, marginTop: 6 }}>✓ Completado</Text>
          : run ? <><Text style={{ fontFamily: F.head, fontSize: 34, color: C.ink, marginTop: 6 }}>{mmss(tm!.end - Date.now())}</Text><Small>Seguí con lo tuyo. Cuando llegue a cero, volvé y completá el paso.</Small></>
          : <Btn style={{ marginTop: 10 }} label={`Empezar (${(f.s || 0) >= 60 ? Math.round((f.s || 0) / 60) + " min" : f.s + " s"})`} onPress={() => startTimer(f.s || 60)} />}
      </View>
    );
  }
  if (f.k === "tool" && f.a && TOOL_BY_ID[f.a]) {
    const T = TOOL_BY_ID[f.a], dn = toolDone(f.a);
    return (
      <View style={{ backgroundColor: C.chip, borderRadius: R, padding: 14, marginTop: 14 }}>
        <Text style={{ fontFamily: F.bold, fontSize: 15, color: C.ink }}>{T.emoji} {f.l}</Text>
        {dn ? <Text style={{ fontFamily: F.bold, color: C.sageD, marginTop: 6 }}>✓ Usada hoy</Text> : f.d ? <Small style={{ marginTop: 4 }}>{f.d}</Small> : null}
        <Btn style={{ marginTop: 10 }} kind={dn ? "ghost" : "sage"} label={dn ? "Abrir de nuevo" : "Abrir"} onPress={() => nav.navigate("Herramienta", { id: f.a })} />
        {f.need === (false as any) ? <Small style={{ marginTop: 6 }}>Opcional.</Small> : null}
      </View>
    );
  }
  if (f.k === "act" || f.k === "tool") {
    const done = !!(it.st && it.st.acts && f.a && it.st.acts[f.a]);
    return (
      <View style={{ backgroundColor: C.chip, borderRadius: R, padding: 14, marginTop: 14 }}>
        <Text style={{ fontFamily: F.bold, fontSize: 15, color: C.ink }}>{f.l || "Actividad guiada"}</Text>
        {f.d ? <Small style={{ marginTop: 4 }}>{f.d}</Small> : null}
        {done ? <Text style={{ fontFamily: F.bold, color: C.sageD, marginTop: 8 }}>✓ Hecha</Text> : (
          <>
            {f.k === "act" && hasAct(f.a) && progId ? <Btn style={{ marginTop: 10 }} label="Hacer ahora" onPress={() => nav.navigate("Actividad", { id: progId, key: f.a })} /> : (
              <>
                <Small style={{ marginTop: 6 }}>La versión guiada de esta herramienta llega en la próxima actualización. Hacela por tu cuenta con la descripción de arriba y marcala cuando termines.</Small>
                <Btn style={{ marginTop: 10 }} kind="ghost" label="Ya la hice" onPress={() => markAct(f.a || "")} />
              </>
            )}
          </>
        )}
        {f.k === "tool" && !f.need ? <Small style={{ marginTop: 6 }}>Opcional.</Small> : null}
      </View>
    );
  }
  return null;
}
