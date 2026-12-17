// Datos reutilizados tal cual de la versión web (programas de 14 pasos y frases).
import "./programas.js";
import "./frases.js";

export type Field = { k: string; l?: string; min?: number; max?: number; ph?: string; n?: number; o?: string[]; need?: number[] | null; s?: number; u?: string; a?: string; d?: string };
export type Step = { t: string; a: string; w: string; f?: Field[]; when?: "am" | "pm"; cardW?: string };
export type Program = {
  id: string; n: string; tag: string; reminder: string; intro: string; q?: string; lo?: string; hi?: string; note?: string;
  log?: Field[]; logKeys?: string[]; ml?: string; days: Step[];
  metric?: (v: any) => number; fmt?: (m: number) => string;
};
const g = globalThis as any;
export const PROGRAMS: Program[] = g.FormaProg.list;
export const PROG_BY_ID: Record<string, Program> = g.FormaProg.byId;
export const FRASES: string[] = g.FRASES;

export const EMOJI: Record<string, string> = { dormir: "😴", celular: "📵", calma: "🧘", estudio: "📚", plata: "💰", movimiento: "🏃", viajes: "✈️", laburo: "💼", tenista: "🎾", futbolista: "⚽", lectura: "📖", idioma: "🗣️" };

export const LEVELS = [
  { n: "Punto de partida", f: 0, t: 2, g: "Entendés dónde estás hoy y empezás a medirlo.", e: "🧭" },
  { n: "Primer cambio", f: 3, t: 5, g: "Cambiás un hábito concreto, chico y real.", e: "🌱" },
  { n: "Hacerlo costumbre", f: 6, t: 8, g: "Repetís hasta que deja de costar.", e: "🔁" },
  { n: "Subir un escalón", f: 9, t: 11, g: "Subís la exigencia con más confianza.", e: "🪜" },
  { n: "Tu nueva rutina", f: 12, t: 13, g: "Cerrás con tu resultado y tu método propio.", e: "🏆" },
];
export const FREE_N = 3;
export const CHEERS = ["El primer paso es el más difícil, y ya lo diste.", "Dos días: ya empieza a ser un patrón.", "No es lo que pensás hacer: es lo que ya hiciste.", "Cada paso es un cambio real en tu día.", "Lo estás haciendo costumbre. Así se cambia.", "Vas más lejos que la mayoría que empieza.", "Constancia le gana a motivación. Y la tenés.", "Tu yo de hace una semana estaría orgulloso."];
