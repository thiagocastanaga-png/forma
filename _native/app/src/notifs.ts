import { Platform } from "react-native";
import * as Notifications from "expo-notifications";
import { PROG_BY_ID } from "./data";

const supported = Platform.OS !== "web";
if (supported) {
  Notifications.setNotificationHandler({ handleNotification: async () => ({ shouldPlaySound: false, shouldSetBadge: false, shouldShowBanner: true, shouldShowList: true }) });
}

export async function notifGranted(): Promise<boolean> {
  if (!supported) return false;
  const p = await Notifications.getPermissionsAsync();
  return p.granted;
}
export async function askNotif(): Promise<boolean> {
  if (!supported) return false;
  if (Platform.OS === "android") await Notifications.setNotificationChannelAsync("forma", { name: "Tu paso del día", importance: Notifications.AndroidImportance.DEFAULT });
  const r = await Notifications.requestPermissionsAsync();
  return r.granted;
}
// Un aviso diario a la hora recomendada del programa actual. Reemplaza el anterior.
export async function scheduleDaily(progId: string | null, hhmm?: string) {
  if (!supported) return;
  await Notifications.cancelAllScheduledNotificationsAsync();
  const P = progId ? PROG_BY_ID[progId] : null; if (!P) return;
  const [h, m] = (hhmm || P.reminder || "19:00").split(":").map((x) => parseInt(x, 10));
  await Notifications.scheduleNotificationAsync({
    content: { title: "Tu paso de hoy en Forma", body: P.n + ": un paso chico, hecho de verdad.", ...(Platform.OS === "android" ? {} : {}) },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: h, minute: m, ...(Platform.OS === "android" ? { channelId: "forma" } : {}) } as any,
  });
}
