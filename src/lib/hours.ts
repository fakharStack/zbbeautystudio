import { business } from "@/data/business";

/** True when the studio is open at the given moment (10 AM to 6 PM, every day, Pakistan time). */
export function isOpenAt(date: Date): boolean {
  const { openHour, closeHour, timeZone } = business.hours;
  const hourText = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(date);
  const hour = Number.parseInt(hourText, 10);
  return hour >= openHour && hour < closeHour;
}
