import { Field, Program, LEVELS } from "./data";

export type Item = { start: string; done: Record<number, string>; last: string | null; dr: Record<string, any>; st: { tm?: { end: number }; acts?: Record<string, number> } | null; lg?: Record<string, any>; fl?: Record<number, any[]> };

export const pad = (n: number) => ("0" + n).slice(-2);
export const today = (d = new Date()) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
export const count = (it?: Item) => (it && it.done ? Object.keys(it.done).length : 0);
export const doneToday = (it?: Item) => !!(it && it.last === today());

export function whenOk(st: { when?: string }, now = new Date()) {
  if (!st.when) return true;
  const m = now.getHours() * 60 + now.getMinutes();
  return st.when === "am" ? m < 840 : m >= 1080;
}
export const whenTxt = (st: { when?: string }) => (st.when === "am" ? "Este paso se hace de día. Está disponible hasta las 14:00." : "Este paso se hace de noche. Se habilita a las 18:00.");
export const mmss = (ms: number) => { const s = Math.max(0, Math.ceil(ms / 1000)); return pad(Math.floor(s / 60)) + ":" + pad(s % 60); };

export function levelOf(n: number) { for (let i = 0; i < LEVELS.length; i++) if (n <= LEVELS[i].t) return i; return LEVELS.length - 1; }
export function xpOf(n: number) { let x = n * 10; LEVELS.forEach((l) => { if (n > l.t) x += 20; }); return x; }

export function fieldCheck(f: Field, key: string, it: Item, toolDone?: (id: string) => boolean): { ok: boolean; v?: any; msg?: string } {
  const bad = (m: string) => ({ ok: false, msg: m });
  const d = it.dr || {};
  let v: any;
  if (f.k === "text") { v = String(d[key] || "").trim(); return v.length >= (f.min || 0) ? { ok: true, v } : bad("Falta completar: " + (f.l || "el texto") + " (un poco más largo)."); }
  if (f.k === "list") { const a: string[] = []; for (let i = 0; i < (f.n || 0); i++) a.push(String(d[key + "_" + i] || "").trim()); const g = a.filter((x) => x.length >= 2); return g.length ? { ok: true, v: g } : bad("Escribí al menos uno: " + (f.l || "")); }
  if (f.k === "choice") {
    v = d[key]; if (v === undefined || v === "") return bad("Elegí una opción: " + (f.l || ""));
    if (f.need && f.need.indexOf(+v) < 0) return bad("Para que este paso cuente, la respuesta tiene que ser: " + f.need.map((i) => f.o![i]).join(" o ") + ". Si hoy no pudiste, probalo de nuevo mañana.");
    return { ok: true, v: +v };
  }
  if (f.k === "time") { v = String(d[key] || ""); return /^\d\d:\d\d$/.test(v) ? { ok: true, v } : bad("Falta una hora (formato 21:30): " + (f.l || "")); }
  if (f.k === "num") { v = parseFloat(String(d[key]).replace(",", ".")); return !isNaN(v) && v >= (f.min || 0) && v <= (f.max || 99999) ? { ok: true, v } : bad("Falta un número válido: " + (f.l || "")); }
  if (f.k === "check") { const all = (f.o || []).every((_, i) => d[key + "_" + i] === 1); return all ? { ok: true, v: 1 } : bad("Marcá todo lo que hiciste. Si falta algo, hacelo primero y después completás el paso."); }
  if (f.k === "timer") return it.st && it.st.tm && Date.now() >= it.st.tm.end ? { ok: true, v: 1 } : bad("Falta terminar el tiempo: " + f.l + ".");
  if (f.k === "act") return it.st && it.st.acts && f.a && it.st.acts[f.a] ? { ok: true, v: 1 } : bad("Marcá la actividad como hecha cuando la completes.");
  if (f.k === "tool") return !f.need || (f.a && toolDone && toolDone(f.a)) || (it.st && it.st.acts && f.a && it.st.acts[f.a]) ? { ok: true, v: 1 } : bad("Falta usar la herramienta: " + f.l + ". " + (f.d || ""));
  return { ok: true };
}

export function streak(it?: Item) {
  if (!it) return 0;
  const D: Record<string, 1> = {}; Object.keys(it.done || {}).forEach((k) => (D[it.done[+k]] = 1));
  let n = 0, i = D[today()] ? 0 : 1;
  while (i < 4000) { const d = new Date(); d.setDate(d.getDate() - i); if (D[today(d)]) { n++; i++; } else break; }
  return n;
}
export const programXp = (P: Program, it?: Item) => (it ? xpOf(count(it)) : 0);
