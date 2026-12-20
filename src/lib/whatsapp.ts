import { business } from "@/data/business";

export function whatsappLink(message: string = business.bookingGreeting): string {
  return `https://wa.me/${business.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export type OrderLine = { name: string; price: number; quantity: number };

export function orderTotal(lines: OrderLine[]): number {
  return lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
}

export function buildOrderMessage(lines: OrderLine[]): string {
  const rows = lines.map(
    (line, i) =>
      `${i + 1}. ${line.name} x ${line.quantity} - ${formatPkr(line.price * line.quantity)}`,
  );
  return [
    "Assalam o Alaikum, I would like to order these products from ZB Beauty Studio:",
    ...rows,
    `Total: ${formatPkr(orderTotal(lines))}`,
    "Please confirm the prices and availability.",
  ].join("\n");
}

export type BookingDetails = { name: string; phone: string; service: string; when: string };

export function buildBookingMessage(details: BookingDetails): string {
  const rows = [
    ["Name", details.name],
    ["Phone", details.phone],
    ["Service", details.service],
    ["Preferred day/time", details.when],
  ]
    .filter(([, value]) => value && value.trim() !== "")
    .map(([label, value]) => `${label}: ${value}`);
  return [business.bookingGreeting, ...rows].join("\n");
}
