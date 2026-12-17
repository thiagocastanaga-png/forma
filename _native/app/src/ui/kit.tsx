import React from "react";
import { Pressable, Text, View, ViewStyle, TextStyle } from "react-native";
import * as Haptics from "expo-haptics";
import { C, F, R } from "../theme";

export const hap = (k: "l" | "m" | "ok" = "l") => {
  try { if (k === "ok") Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); else Haptics.impactAsync(k === "l" ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium); } catch {}
};

export function Btn({ label, onPress, kind = "sage", disabled, style }: { label: string; onPress: () => void; kind?: "sage" | "ink" | "ghost"; disabled?: boolean; style?: ViewStyle }) {
  const bg = kind === "sage" ? C.sage : kind === "ink" ? C.ink : "transparent";
  const fg = kind === "ink" ? C.bg : C.ink;
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={() => { hap("l"); onPress(); }}
      style={({ pressed }) => [{ backgroundColor: bg, borderRadius: 999, paddingVertical: 15, paddingHorizontal: 22, alignItems: "center", opacity: disabled ? 0.45 : pressed ? 0.85 : 1, borderWidth: kind === "ghost" ? 1.5 : 0, borderColor: C.ink }, style]}>
      <Text style={{ fontFamily: F.bold, fontSize: 16, color: fg }}>{label}</Text>
    </Pressable>
  );
}
export const Card = ({ children, style, dark }: { children: React.ReactNode; style?: ViewStyle; dark?: boolean }) => (
  <View style={[{ backgroundColor: dark ? C.ink : C.surf, borderRadius: R, padding: 16, marginTop: 12, borderWidth: dark ? 0 : 1, borderColor: C.line }, style]}>{children}</View>
);
export const H1 = ({ children, style }: { children: React.ReactNode; style?: TextStyle }) => <Text style={[{ fontFamily: F.head, fontSize: 30, color: C.ink, letterSpacing: -0.8 }, style]}>{children}</Text>;
export const H2 = ({ children, style }: { children: React.ReactNode; style?: TextStyle }) => <Text style={[{ fontFamily: F.head, fontSize: 20, color: C.ink, letterSpacing: -0.4 }, style]}>{children}</Text>;
export const P = ({ children, style }: { children: React.ReactNode; style?: TextStyle }) => <Text style={[{ fontFamily: F.body, fontSize: 15.5, lineHeight: 22, color: C.ink }, style]}>{children}</Text>;
export const Small = ({ children, style }: { children: React.ReactNode; style?: TextStyle }) => <Text style={[{ fontFamily: F.body, fontSize: 13, lineHeight: 18, color: C.muted }, style]}>{children}</Text>;
export const Bar = ({ pct }: { pct: number }) => (
  <View style={{ height: 8, borderRadius: 4, backgroundColor: C.chip, overflow: "hidden", marginTop: 8 }}>
    <View style={{ width: `${Math.max(0, Math.min(100, pct))}%`, height: 8, backgroundColor: C.sageD }} />
  </View>
);
