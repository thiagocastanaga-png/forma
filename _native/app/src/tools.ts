import REC from "./data/records.json";

export type TF = { key: string; l: string; k: "text" | "num" | "choice" | "time"; ph?: string; o?: string[]; opt?: boolean; max?: number };
export type RItem = { id: string; sp: string; n: string; u: string; up: boolean; how: string };
export type ToolDef = { id: string; n: string; d: string; emoji: string; kind: "entries" | "records" | "deck" | "breath" | "focus"; fields?: TF[]; line?: string; items?: RItem[]; simple?: boolean };

const E = (id: string, emoji: string, n: string, d: string, fields: TF[], line: string, simple = false): ToolDef => ({ id, n, d, emoji, kind: "entries", fields, line, simple });

export const TOOLS: ToolDef[] = [
  { id: "tests", n: "Tests físicos", d: "Medí velocidad, salto, fuerza y resistencia y repetilos cada 4 a 6 semanas.", emoji: "📏", kind: "records", items: REC.TESTS as RItem[] },
  { id: "desafios", n: "Desafíos de práctica", d: "Ejercicios de tenis y fútbol con puntaje: anotá cada intento y superá tu récord.", emoji: "🎯", kind: "records", items: REC.DRILLS as RItem[] },
  E("entreno", "🏋️", "Mi entrenamiento", "Anotá cada ejercicio: series, repeticiones o carga y qué tan duro estuvo.", [
    { key: "ej", l: "Ejercicio", k: "text", ph: "Ej: sentadilla" }, { key: "se", l: "Series", k: "num" }, { key: "re", l: "Repeticiones o carga", k: "text", ph: "Ej: 8 reps con 40 kg" },
    { key: "rpe", l: "¿Qué tan duro estuvo?", k: "choice", o: ["Suave", "Medio", "Duro", "Muy duro"] }], "{ej} · {se} series · {re} · {rpe}"),
  E("partidos", "🏆", "Diario de partidos", "Resultado, cómo jugaste y qué mejorar.", [
    { key: "riv", l: "Rival", k: "text" }, { key: "res", l: "Resultado", k: "choice", o: ["Gané", "Empaté", "Perdí"] },
    { key: "como", l: "Cómo jugaste", k: "text" }, { key: "mej", l: "Qué mejorar", k: "text" }], "vs {riv} · {res} · {mej}"),
  E("partido", "🗺️", "Plan de partido", "Rival, plan A y B, tus 3 claves y tu frase.", [
    { key: "riv", l: "Rival", k: "text" }, { key: "como", l: "¿Cómo juega?", k: "text" }, { key: "pa", l: "Mi plan A", k: "text" }, { key: "pb", l: "Mi plan B si no funciona", k: "text" },
    { key: "k1", l: "Clave 1", k: "text" }, { key: "k2", l: "Clave 2", k: "text", opt: true }, { key: "k3", l: "Clave 3", k: "text", opt: true }, { key: "fr", l: "Mi frase para los momentos difíciles", k: "text", opt: true }], "vs {riv} · A: {pa} · B: {pb}"),
  E("sueno", "🌙", "Registro de sueño", "Anotá cómo dormiste.", [
    { key: "a", l: "¿A qué hora te acostaste?", k: "time" }, { key: "b", l: "¿A qué hora te despertaste?", k: "time" }, { key: "c", l: "¿Cómo dormiste?", k: "choice", o: ["Mal", "Regular", "Bien"] }], "{a} → {b} · {c}"),
  E("pantalla", "📵", "Registro de celular", "Tu tiempo de pantalla por día.", [{ key: "min", l: "Minutos de pantalla", k: "num", max: 1440 }], "{min} min de pantalla"),
  E("animo", "🙂", "Registro de ánimo", "Anotá cómo te sentís.", [
    { key: "a", l: "¿Cómo estás?", k: "choice", o: ["Mal", "Bajo", "Normal", "Bien", "Muy bien"] }, { key: "n", l: "¿Qué lo movió?", k: "text", opt: true }], "{a} · {n}"),
  E("pensar", "💭", "Registro de pensamientos", "Qué pasó, qué pensaste y una forma más equilibrada de verlo.", [
    { key: "p", l: "¿Qué pasó?", k: "text" }, { key: "t", l: "¿Qué pensaste?", k: "text" }, { key: "e", l: "¿Qué sentiste?", k: "choice", o: ["Ansiedad", "Tristeza", "Enojo", "Culpa", "Vergüenza", "Miedo"] }, { key: "alt", l: "Una forma más equilibrada de verlo", k: "text" }], "{p} → {alt}"),
  E("mover", "🚶", "Registro de movimiento", "Sumá tus minutos de actividad.", [
    { key: "min", l: "Minutos", k: "num", max: 600 }, { key: "t", l: "Qué hiciste", k: "choice", o: ["Caminar", "Correr", "Fuerza", "Deporte", "Otro"] }], "{t} · {min} min"),
  E("gastos", "💸", "Registro de gastos", "Anotá en segundos en qué se va la plata.", [
    { key: "m", l: "Monto ($)", k: "num", max: 99999999 }, { key: "c", l: "Concepto", k: "text" }, { key: "cat", l: "Categoría", k: "choice", o: ["Comida", "Transporte", "Salidas", "Casa", "Otros"] }], "${m} · {c} · {cat}"),
  E("fijos", "🧾", "Gastos fijos y cuotas", "Lo que pagás cada mes y cuándo vence.", [
    { key: "c", l: "Concepto", k: "text" }, { key: "m", l: "Monto ($)", k: "num", max: 99999999 }, { key: "d", l: "Día del mes que vence", k: "num", max: 31 }], "{c} · ${m} · vence el {d}", true),
  E("libros", "📖", "Mis libros", "Lo que leés, en qué página vas y tus minutos por día.", [
    { key: "t", l: "Libro", k: "text" }, { key: "p", l: "Página en la que vas", k: "num", max: 5000 }, { key: "min", l: "Minutos que leíste hoy", k: "num", max: 600 }], "{t} · pág. {p} · {min} min"),
  E("postul", "💼", "Mis postulaciones", "Seguí cada búsqueda.", [
    { key: "e", l: "Empresa", k: "text" }, { key: "p", l: "Puesto", k: "text" }, { key: "s", l: "Estado", k: "choice", o: ["Enviada", "Entrevista", "Prueba", "Oferta", "Descartada"] }], "{e} · {p} · {s}"),
  E("examen", "📝", "Plan de examen", "Materia, fecha y temas.", [
    { key: "m", l: "Materia", k: "text" }, { key: "f", l: "Fecha del examen", k: "text", ph: "Ej: 20/03" }, { key: "t", l: "Temas", k: "text" }], "{m} · {f} · {t}", true),
  E("correr", "🏃", "De 0 a 5 km", "Anotá cada salida.", [
    { key: "min", l: "Minutos", k: "num", max: 300 }, { key: "s", l: "Cómo te sentiste", k: "choice", o: ["Pesado", "Normal", "Bien", "Excelente"] }], "{min} min · {s}", true),
  E("viaje", "✈️", "Mi viaje", "Destino, fecha y presupuesto.", [
    { key: "d", l: "Destino", k: "text" }, { key: "f", l: "Fecha", k: "text", ph: "Ej: enero" }, { key: "p", l: "Presupuesto ($)", k: "num", max: 99999999 }], "{d} · {f} · ${p}", true),
  E("valija", "🧳", "Valija", "Lo que ya guardaste.", [{ key: "i", l: "Qué guardaste", k: "text" }], "{i}", true),
  E("matriz", "🧭", "Matriz de prioridades", "Ordená lo pendiente y elegí tu foco de hoy.", [
    { key: "t", l: "Tarea pendiente", k: "text" }, { key: "q", l: "Cuadrante", k: "choice", o: ["Urgente e importante", "Importante, no urgente", "Urgente, no importante", "Ni lo uno ni lo otro"] }], "{t} · {q}", true),
  E("revision", "🗓️", "Revisión semanal", "Cuatro preguntas para cerrar la semana.", [
    { key: "a", l: "¿Qué salió bien esta semana?", k: "text" }, { key: "b", l: "¿Qué salió mal o te frenó?", k: "text" }, { key: "c", l: "¿Qué aprendiste?", k: "text" }, { key: "d", l: "Prioridad de la próxima semana", k: "text" }], "Prioridad: {d}", true),
  E("rutinas", "✅", "Mis rutinas", "Anotá la rutina que hiciste hoy.", [
    { key: "r", l: "Rutina", k: "text", ph: "Ej: mañana, noche, estudio" }, { key: "p", l: "Pasos que hiciste", k: "text" }], "{r} · {p}", true),
  E("comidas", "🍽️", "Comidas y agua", "Tus comidas y tus vasos de agua del día.", [
    { key: "c", l: "Comidas que hiciste", k: "choice", o: ["1", "2", "3", "4"] }, { key: "w", l: "Vasos de agua", k: "num", max: 30 }], "{c} comidas · {w} vasos de agua", true),
  E("menu", "🛒", "Menú semanal y compras", "Qué vas a comer y qué tenés que comprar.", [
    { key: "d", l: "Día y comida", k: "text", ph: "Ej: lunes almuerzo: pollo con arroz" }, { key: "x", l: "Qué falta comprar", k: "text", opt: true }], "{d} · {x}", true),
  E("ahorro", "🐷", "Metas de ahorro", "Poné una meta y sumá aportes.", [
    { key: "g", l: "Meta", k: "text", ph: "Ej: zapatillas" }, { key: "m", l: "Aporte de hoy ($)", k: "num", max: 99999999 }], "{g} · aporte ${m}", true),
  { id: "ritmos", n: "Respiración con ritmos", d: "Caja, 4-7-8 y coherente, con guía animada.", emoji: "🌬️", kind: "breath" },
  { id: "enfoque", n: "Foco con contador", d: "Sesiones de 15 a 60 minutos.", emoji: "⏱️", kind: "focus" },
  { id: "tarjetas", n: "Tarjetas de repaso", d: "Creá tarjetas y repasalas.", emoji: "🗂️", kind: "deck" },
];
export const TOOL_BY_ID: Record<string, ToolDef> = Object.fromEntries(TOOLS.map((t) => [t.id, t]));

export type ToolData = { e: Record<string, any>[]; r: Record<string, { d: string; v: number }[]>; rv: string[] };
export const emptyTool = (): ToolData => ({ e: [], r: {}, rv: [] });

export function toolDoneToday(td: ToolData | undefined, today: string) {
  if (!td) return false;
  return td.e.some((x) => x.d === today && !x.card) || Object.keys(td.r || {}).some((k) => td.r[k].some((x) => x.d === today)) || (td.rv || []).includes(today);
}
export const fmtLine = (line: string, e: Record<string, any>) => line.replace(/\{(\w+)\}/g, (_, k) => (e[k] === undefined || e[k] === "" ? "" : String(e[k]))).replace(/(\s·\s)+$/g, "").replace(/\s·\s·\s/g, " · ").trim();
export const bestOf = (a: { v: number }[], up: boolean) => (a.length ? (up ? Math.max : Math.min)(...a.map((x) => x.v)) : null);
export const fmtV = (v: number | null, u: string) => (v == null ? "—" : (u === "s" ? Math.round(v * 100) / 100 : Math.round(v * 10) / 10).toString().replace(".", ",") + " " + u);
