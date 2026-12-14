import { useEffect, useState } from "react";
import { interviews, LIVE_LENGTH_MIN, type Interview } from "@/data/podcast-agenda";

/*
 * When the podcast is on air. Everything reads the interview schedule in
 * Brasília time: during an interview's slot the site says "Ao vivo agora"
 * and the player shows the channel's live stream; otherwise it names the
 * next one.
 */

const TZ = "America/Sao_Paulo";
const MIN = 60_000;

const startOf = (item: Interview) => new Date(item.start).getTime();
const endOf = (item: Interview) => startOf(item) + LIVE_LENGTH_MIN * MIN;

export function liveNow(now = Date.now()) {
  return interviews.find((item) => startOf(item) <= now && now < endOf(item));
}

/** The first interview that has not ended yet (the last one when all have). */
export function nextInterview(now = Date.now()) {
  return interviews.find((item) => now < endOf(item)) ?? interviews[interviews.length - 1];
}

/** Re-reads the clock every minute, so the live badge turns on by itself. */
export function useNow(every = MIN) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), every);
    return () => window.clearInterval(id);
  }, [every]);
  return now;
}

const parts = (date: Date) => {
  const [y, m, d] = date.toLocaleDateString("en-CA", { timeZone: TZ }).split("-").map(Number);
  return { y, m, d };
};

/** Days since the epoch of the Monday that starts this date's week. */
function mondayOf(date: Date) {
  const { y, m, d } = parts(date);
  const days = Date.UTC(y, m - 1, d) / (24 * 60 * MIN);
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return days - ((weekday + 6) % 7);
}

export function weekLabel(item: Interview, now = Date.now()) {
  const diff = (mondayOf(new Date(item.start)) - mondayOf(new Date(now))) / 7;
  if (diff === 0) return "Esta semana";
  if (diff === 1) return "Próxima semana";
  return `Semana de ${dayMonth(new Date(item.start))}`;
}

const cap = (text: string) => text.charAt(0).toLocaleUpperCase("pt-BR") + text.slice(1);

const dayMonth = (date: Date) => date.toLocaleDateString("pt-BR", { timeZone: TZ, day: "2-digit", month: "2-digit" });

/** "Terça, 15/12" */
export function dayLabel(item: Interview) {
  const date = new Date(item.start);
  const weekday = date.toLocaleDateString("pt-BR", { timeZone: TZ, weekday: "long" }).replace("-feira", "");
  return `${cap(weekday)}, ${dayMonth(date)}`;
}

/** "19h" or "19h30" */
export function timeLabel(item: Interview) {
  const [h, m] = new Date(item.start)
    .toLocaleTimeString("pt-BR", { timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false })
    .split(":");
  return `${Number(h)}h${m === "00" ? "" : m}`;
}

/** "Terça, 15/12, às 19h" */
export const when = (item: Interview) => `${dayLabel(item)}, às ${timeLabel(item)}`;

export { interviews };
export type { Interview };
