import React, { createContext, useContext, useEffect, useRef, useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PROG_BY_ID, FREE_N } from "./data";
import { Item, count, doneToday, fieldCheck, whenOk, whenTxt, today } from "./logic";
import { ToolData, emptyTool, toolDoneToday } from "./tools";

export type State = { name: string | null; cur: string | null; items: Record<string, Item>; proUntil: number; devPro: boolean; created: number; tools: Record<string, ToolData> };
const KEY = "forma-native-v1";
const blank = (): State => ({ name: null, cur: null, items: {}, proUntil: 0, devPro: false, created: Date.now(), tools: {} });

type Ctx = {
  s: State; ready: boolean;
  isPro: boolean; can: (id: string) => boolean;
  register: (name: string) => void; rename: (name: string) => void;
  start: (id: string) => void; setCur: (id: string) => void;
  draft: (id: string, key: string, val: any) => void;
  startTimer: (id: string, secs: number) => void; markAct: (id: string, a: string) => void;
  submit: (id: string) => { ok: boolean; msg?: string };
  reset: () => void; toggleDevPro: () => void;
  toolDone: (id: string) => boolean;
  addEntry: (id: string, e: Record<string, any>) => void; delEntry: (id: string, idx: number) => void;
  addRecord: (id: string, item: string, v: number) => void; review: (id: string) => void;
};
const Store = createContext<Ctx>(null as any);
export const useStore = () => useContext(Store);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [s, setS] = useState<State>(blank());
  const [ready, setReady] = useState(false);
  const ref = useRef(s); ref.current = s;

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => { if (raw) { try { setS({ ...blank(), ...JSON.parse(raw) }); } catch {} } }).finally(() => setReady(true));
  }, []);
  useEffect(() => { if (ready) AsyncStorage.setItem(KEY, JSON.stringify(s)).catch(() => {}); }, [s, ready]);

  const upd = useCallback((f: (x: State) => State) => setS((x) => f(x)), []);
  const isPro = s.devPro || s.proUntil > Date.now();
  const can = (id: string) => isPro || count(s.items[id]) < FREE_N;
  const item = (x: State, id: string): Item => x.items[id] || { start: today(), done: {}, last: null, dr: {}, st: null };
  const put = (x: State, id: string, it: Item): State => ({ ...x, items: { ...x.items, [id]: it } });

  const api: Ctx = {
    s, ready, isPro, can,
    register: (name) => upd((x) => ({ ...x, name: name.trim(), created: Date.now() })),
    rename: (name) => upd((x) => ({ ...x, name: name.trim() })),
    start: (id) => upd((x) => ({ ...put(x, id, item(x, id)), cur: id })),
    setCur: (id) => upd((x) => ({ ...x, cur: id })),
    draft: (id, key, val) => upd((x) => { const it = item(x, id); return put(x, id, { ...it, dr: { ...it.dr, [key]: val } }); }),
    startTimer: (id, secs) => upd((x) => { const it = item(x, id); return put(x, id, { ...it, st: { ...(it.st || {}), tm: { end: Date.now() + secs * 1000 } } }); }),
    markAct: (id, a) => upd((x) => { const it = item(x, id); return put(x, id, { ...it, st: { ...(it.st || {}), acts: { ...((it.st && it.st.acts) || {}), [a]: 1 } } }); }),
    submit: (id) => {
      const x = ref.current, P = PROG_BY_ID[id], it = item(x, id), n = count(it);
      if (!P || n >= 14) return { ok: false, msg: "Este programa ya está completo." };
      if (!can(id)) return { ok: false, msg: "El nivel 1 es gratis. Para seguir, activá Forma Pro." };
      if (doneToday(it)) return { ok: false, msg: "Ya hiciste el paso de hoy. Mañana sigue el próximo." };
      const st = P.days[n];
      if (!whenOk(st)) return { ok: false, msg: whenTxt(st) };
      const data: { log: Record<string, any>; f: any[] } = { log: {}, f: [] };
      let anyLog = false;
      for (let i = 0; i < (P.log || []).length; i++) {
        const v0 = (it.dr || {})["L" + i]; if (v0 === undefined || v0 === "" || v0 === null) continue;
        const r = fieldCheck(P.log![i], "L" + i, it); if (!r.ok) return r; data.log[P.logKeys![i]] = r.v; anyLog = true;
      }
      const required = (st.f || []).some((f) => f.k !== "tool" || (f.need as any) !== false);
      if (P.log && P.log.length && !anyLog && !required) return { ok: false, msg: "Cargá tu registro de hoy para que el paso cuente." };
      for (let i = 0; i < (st.f || []).length; i++) { const r = fieldCheck(st.f![i], "F" + i, it, (id2) => toolDoneToday(x.tools[id2], today())); if (!r.ok) return r; data.f.push(r.v); }
      const next: Item = { ...it, done: { ...it.done, [n]: today() }, last: today(), dr: {}, st: null, fl: { ...(it.fl || {}), [n]: data.f } };
      if (P.log && anyLog) next.lg = { ...(it.lg || {}), [today()]: data.log };
      upd((y) => put(y, id, next));
      return { ok: true };
    },
    toolDone: (id) => toolDoneToday(s.tools[id], today()),
    addEntry: (id, e) => upd((x) => ({ ...x, tools: { ...x.tools, [id]: { ...(x.tools[id] || emptyTool()), e: [...(x.tools[id] || emptyTool()).e, { ...e, d: today() }] } } })),
    delEntry: (id, idx) => upd((x) => { const t = x.tools[id] || emptyTool(); return { ...x, tools: { ...x.tools, [id]: { ...t, e: t.e.filter((_, i) => i !== idx) } } }; }),
    addRecord: (id, item, v) => upd((x) => { const t = x.tools[id] || emptyTool(); return { ...x, tools: { ...x.tools, [id]: { ...t, r: { ...t.r, [item]: [...(t.r[item] || []), { d: today(), v }] } } } }; }),
    review: (id) => upd((x) => { const t = x.tools[id] || emptyTool(); return { ...x, tools: { ...x.tools, [id]: { ...t, rv: [...(t.rv || []).filter((d) => d !== today()), today()] } } }; }),
    reset: () => { AsyncStorage.removeItem(KEY).catch(() => {}); setS(blank()); },
    toggleDevPro: () => upd((x) => ({ ...x, devPro: !x.devPro })),
  };
  return <Store.Provider value={api}>{children}</Store.Provider>;
}
