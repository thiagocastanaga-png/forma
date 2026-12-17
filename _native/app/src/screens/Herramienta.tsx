import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { useStore } from "../store";
import { TOOL_BY_ID, TF, ToolDef, RItem, bestOf, fmtLine, fmtV } from "../tools";
import { today } from "../logic";
import { Btn, Card, H1, H2, P, Small, hap } from "../ui/kit";
import { C, F, R } from "../theme";

const inp = { fontFamily: F.body, fontSize: 16, color: C.ink, backgroundColor: C.surf, borderWidth: 1, borderColor: C.line, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, marginTop: 6 } as const;
const Lab = ({ t }: { t: string }) => <Text style={{ fontFamily: F.bold, fontSize: 14, color: C.ink, marginTop: 14 }}>{t}</Text>;
const dm = (d: string) => d.slice(8) + "/" + d.slice(5, 7);

function FormFields({ fields, v, setV }: { fields: TF[]; v: Record<string, any>; setV: (k: string, x: any) => void }) {
  return <>{fields.map((f) => (
    <View key={f.key}>
      <Lab t={f.l + (f.opt ? " (opcional)" : "")} />
      {f.k === "choice" ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 8 }}>
          {(f.o || []).map((o) => { const on = v[f.key] === o; return <Pressable key={o} onPress={() => { hap("l"); setV(f.key, o); }} style={{ backgroundColor: on ? C.ink : C.chip, borderRadius: 999, paddingVertical: 10, paddingHorizontal: 14 }}><Text style={{ fontFamily: F.bold, fontSize: 14, color: on ? C.bg : C.ink }}>{o}</Text></Pressable>; })}
        </View>
      ) : f.k === "time" ? (
        <TextInput style={inp} keyboardType="numbers-and-punctuation" maxLength={5} placeholder="21:30" placeholderTextColor="#9b968a" value={String(v[f.key] ?? "")} onChangeText={(t) => { const dg = t.replace(/[^0-9]/g, "").slice(0, 4); setV(f.key, dg.length >= 3 ? dg.slice(0, 2) + ":" + dg.slice(2) : dg); }} />
      ) : f.k === "num" ? (
        <TextInput style={inp} keyboardType="numeric" value={String(v[f.key] ?? "")} onChangeText={(t) => setV(f.key, t.replace(/[^0-9.,]/g, ""))} />
      ) : (
        <TextInput style={inp} maxLength={160} placeholder={f.ph || ""} placeholderTextColor="#9b968a" value={String(v[f.key] ?? "")} onChangeText={(t) => setV(f.key, t)} />
      )}
    </View>
  ))}</>;
}

function Entries({ T }: { T: ToolDef }) {
  const { s, addEntry, delEntry } = useStore(); const [v, setV] = useState<Record<string, any>>({}); const [msg, setMsg] = useState(""); const [open, setOpen] = useState(false);
  const list = (s.tools[T.id]?.e || []).map((e, i) => ({ e, i })).reverse();
  const save = () => {
    const out: Record<string, any> = {};
    for (const f of T.fields!) {
      const x = String(v[f.key] ?? "").trim();
      if (!x) { if (f.opt) continue; return setMsg("Falta completar: " + f.l); }
      if (f.k === "num") { const n = parseFloat(x.replace(",", ".")); if (!(n >= 0) || n > (f.max || 99999999)) return setMsg("Número inválido: " + f.l); out[f.key] = n; }
      else if (f.k === "time") { if (!/^\d\d:\d\d$/.test(x)) return setMsg("Poné la hora así: 21:30"); out[f.key] = x; }
      else out[f.key] = x;
    }
    addEntry(T.id, out); hap("ok"); setV({}); setMsg(""); setOpen(false);
  };
  return (
    <>
      {open || !list.length ? (
        <Card><FormFields fields={T.fields!} v={v} setV={(k, x) => { setMsg(""); setV({ ...v, [k]: x }); }} />
          {msg ? <Text style={{ color: C.err, fontFamily: F.body, marginTop: 12 }}>{msg}</Text> : null}
          <Btn style={{ marginTop: 16 }} label="Guardar" onPress={save} />
          {list.length ? <Btn style={{ marginTop: 8 }} kind="ghost" label="Cancelar" onPress={() => setOpen(false)} /> : null}</Card>
      ) : <Btn style={{ marginTop: 16 }} label="+ Nuevo registro" onPress={() => setOpen(true)} />}
      {list.length ? <Text style={{ fontFamily: F.bold, fontSize: 12, color: C.muted, marginTop: 22, letterSpacing: 1 }}>TUS REGISTROS</Text> : null}
      {list.slice(0, 40).map(({ e, i }) => (
        <Card key={i} style={{ marginTop: 8, flexDirection: "row", alignItems: "center", gap: 10 }}>
          <View style={{ flex: 1 }}><Small>{dm(e.d)}{e.d === today() ? " · hoy" : ""}</Small><Text style={{ fontFamily: F.body, fontSize: 15, color: C.ink, marginTop: 2 }}>{fmtLine(T.line!, e)}</Text></View>
          <Pressable onPress={() => delEntry(T.id, i)} hitSlop={10}><Text style={{ color: C.muted, fontSize: 18 }}>✕</Text></Pressable>
        </Card>
      ))}
    </>
  );
}

function Records({ T }: { T: ToolDef }) {
  const { s, addRecord } = useStore(); const [sel, setSel] = useState<RItem | null>(null); const [val, setVal] = useState(""); const [pr, setPr] = useState<string | null>(null);
  const R_ = s.tools[T.id]?.r || {};
  if (sel) {
    const a = R_[sel.id] || [], b = bestOf(a, sel.up);
    const save = () => {
      const n = parseFloat(val.replace(",", ".")); if (!(n >= 0) || n > 100000) return;
      const was = b; addRecord(T.id, sel.id, n); setVal("");
      if (was != null && (sel.up ? n > was : n < was)) { hap("ok"); setPr(fmtV(n, sel.u)); } else { hap("m"); setSel(null); }
    };
    if (pr) return <Card style={{ alignItems: "center" }}><Text style={{ fontSize: 56 }}>🏆</Text><H2>¡Nuevo récord!</H2><P style={{ marginTop: 6 }}>{sel.n}: {pr}</P><Btn style={{ alignSelf: "stretch", marginTop: 16 }} kind="ink" label="Seguir" onPress={() => { setPr(null); setSel(null); }} /></Card>;
    return (
      <Card><H2>{sel.n}</H2><P style={{ marginTop: 8 }}>{sel.how}</P>
        {b != null ? <Small style={{ marginTop: 8 }}>🏆 Tu récord: {fmtV(b, sel.u)}</Small> : null}
        <Lab t={`Tu resultado (${sel.u})`} /><TextInput style={inp} keyboardType="numeric" value={val} onChangeText={(t) => setVal(t.replace(/[^0-9.,]/g, ""))} />
        <Btn style={{ marginTop: 16 }} label="Guardar resultado" onPress={save} /><Btn style={{ marginTop: 8 }} kind="ghost" label="Volver" onPress={() => setSel(null)} /></Card>
    );
  }
  return (
    <>{[["t", "🎾 Tenis"], ["f", "⚽ Fútbol"], ["g", "💪 Generales"]].map(([sp, name]) => {
      const L = (T.items || []).filter((x) => x.sp === sp); if (!L.length) return null;
      return <Card key={sp}><Text style={{ fontFamily: F.bold, fontSize: 16, color: C.ink }}>{name}</Text>
        {L.map((x) => { const a = R_[x.id] || [], b = bestOf(a, x.up), lt = a[a.length - 1]; return (
          <Pressable key={x.id} onPress={() => { hap("l"); setSel(x); setVal(""); }} style={{ paddingVertical: 12, borderTopWidth: 1, borderTopColor: C.line, marginTop: 8 }}>
            <Text style={{ fontFamily: F.bold, fontSize: 15, color: C.ink }}>{x.n}</Text>
            <Small>{a.length ? `🏆 ${fmtV(b, x.u)} · último ${fmtV(lt.v, x.u)} · ${a.length} ${a.length === 1 ? "intento" : "intentos"}` : "Sin datos todavía · tocá para medir"}</Small>
          </Pressable>); })}</Card>;
    })}</>
  );
}

function Deck({ T }: { T: ToolDef }) {
  const { s, addEntry, delEntry, review } = useStore(); const cards = (s.tools[T.id]?.e || []).map((e, i) => ({ e, i })).filter((x) => x.e.card);
  const [q, setQ] = useState(""); const [a, setA] = useState(""); const [mode, setMode] = useState<"list" | "rev">("list"); const [k, setK] = useState(0); const [show, setShow] = useState(false);
  if (mode === "rev" && cards.length) {
    const c = cards[k % cards.length].e;
    return (
      <Card><Small>Tarjeta {Math.min(k + 1, cards.length)} de {cards.length}</Small><H2 style={{ marginTop: 6 }}>{c.q}</H2>
        {show ? <P style={{ marginTop: 14 }}>{c.a}</P> : null}
        {!show ? <Btn style={{ marginTop: 18 }} label="Ver respuesta" onPress={() => setShow(true)} /> : (
          <View style={{ flexDirection: "row", gap: 10, marginTop: 18 }}>
            <Btn style={{ flex: 1 }} kind="ghost" label="No la sabía" onPress={() => { review(T.id); setShow(false); k + 1 >= cards.length ? (setMode("list"), setK(0)) : setK(k + 1); }} />
            <Btn style={{ flex: 1 }} label="La sabía" onPress={() => { review(T.id); hap("ok"); setShow(false); k + 1 >= cards.length ? (setMode("list"), setK(0)) : setK(k + 1); }} />
          </View>)}
        <Btn style={{ marginTop: 10 }} kind="ghost" label="Salir" onPress={() => { setMode("list"); setK(0); setShow(false); }} /></Card>
    );
  }
  return (
    <>
      {cards.length ? <Btn style={{ marginTop: 16 }} label={`Repasar ${cards.length} ${cards.length === 1 ? "tarjeta" : "tarjetas"}`} onPress={() => { setMode("rev"); setK(0); setShow(false); }} /> : null}
      <Card><Lab t="Pregunta" /><TextInput style={inp} value={q} onChangeText={setQ} maxLength={140} /><Lab t="Respuesta" /><TextInput style={inp} value={a} onChangeText={setA} maxLength={200} />
        <Btn style={{ marginTop: 14 }} kind="ink" label="Agregar tarjeta" onPress={() => { if (q.trim().length < 2 || a.trim().length < 1) return; addEntry(T.id, { card: 1, q: q.trim(), a: a.trim() }); setQ(""); setA(""); hap("l"); }} /></Card>
      {cards.map(({ e, i }) => <Card key={i} style={{ marginTop: 8, flexDirection: "row", gap: 10, alignItems: "center" }}><View style={{ flex: 1 }}><Text style={{ fontFamily: F.bold, color: C.ink }}>{e.q}</Text><Small>{e.a}</Small></View><Pressable onPress={() => delEntry(T.id, i)} hitSlop={10}><Text style={{ color: C.muted, fontSize: 18 }}>✕</Text></Pressable></Card>)}
    </>
  );
}

export default function Herramienta() {
  const nav = useNavigation<any>(); const { id } = useRoute<any>().params as { id: string }; const T = TOOL_BY_ID[id]; const { toolDone } = useStore();
  if (!T) return null;
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }} edges={["bottom"]}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }} keyboardVerticalOffset={90}>
        <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 60 }} keyboardShouldPersistTaps="handled">
          <Text style={{ fontSize: 40 }}>{T.emoji}</Text>
          <H1 style={{ fontSize: 26, marginTop: 4 }}>{T.n}</H1>
          <P style={{ marginTop: 6 }}>{T.d}</P>
          {toolDone(T.id) ? <Text style={{ fontFamily: F.bold, color: C.sageD, marginTop: 10 }}>✓ Usada hoy</Text> : null}
          {T.simple ? <Small style={{ marginTop: 8 }}>Versión simple: la versión completa con cuentas y gráficos llega más adelante.</Small> : null}
          {T.kind === "entries" ? <Entries T={T} /> : T.kind === "records" ? <Records T={T} /> : <Deck T={T} />}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
