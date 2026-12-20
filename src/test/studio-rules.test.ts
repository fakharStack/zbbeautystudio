import { describe, expect, it } from "vitest";
import { lowestPrice } from "@/data/services";
import { isOpenAt } from "@/lib/hours";
import { buildBookingMessage, buildOrderMessage, orderTotal, whatsappLink } from "@/lib/whatsapp";

describe("opening hours (10 AM to 6 PM, every day, Pakistan time)", () => {
  // Pakistan is UTC+5.
  it("is closed just before 10 AM", () => {
    expect(isOpenAt(new Date("2026-12-20T04:59:00Z"))).toBe(false);
  });
  it("is open from 10 AM", () => {
    expect(isOpenAt(new Date("2026-12-20T05:00:00Z"))).toBe(true);
  });
  it("is open until just before 6 PM", () => {
    expect(isOpenAt(new Date("2026-12-20T12:59:00Z"))).toBe(true);
  });
  it("is closed from 6 PM", () => {
    expect(isOpenAt(new Date("2026-12-20T13:00:00Z"))).toBe(false);
  });
});

describe("WhatsApp order list", () => {
  const lines = [
    { name: "ADA (Adapalene 0.1%)", price: 400, quantity: 2 },
    { name: "Lycovit (Syrup)", price: 320, quantity: 1 },
  ];
  it("adds up the total", () => {
    expect(orderTotal(lines)).toBe(1120);
  });
  it("lists every item and the total in the message", () => {
    const message = buildOrderMessage(lines);
    expect(message).toContain("1. ADA (Adapalene 0.1%) x 2 - PKR 800");
    expect(message).toContain("2. Lycovit (Syrup) x 1 - PKR 320");
    expect(message).toContain("Total: PKR 1,120");
  });
});

describe("WhatsApp booking message", () => {
  it("starts with the greeting and carries the form details", () => {
    const message = buildBookingMessage({
      name: "Ayesha",
      phone: "0300 1234567",
      service: "Bridal makeup",
      when: "Saturday, 2:00 PM",
    });
    expect(
      message.startsWith(
        "Assalam o Alaikum, I would like to book an appointment at ZB Beauty Studio.",
      ),
    ).toBe(true);
    expect(message).toContain("Name: Ayesha");
    expect(message).toContain("Service: Bridal makeup");
    expect(message).toContain("Preferred day/time: Saturday, 2:00 PM");
  });
});

describe("service group starting price", () => {
  const image = { src: "", alt: "", width: 1, height: 1 };
  it("is the lowest confirmed price", () => {
    const group = {
      title: "Hair",
      image,
      items: [
        { name: "Haircut", price: 800 },
        { name: "Blow dry", price: 500 },
        { name: "Colour", price: null },
      ],
    };
    expect(lowestPrice(group)).toBe(500);
  });
  it("is empty while no price is confirmed, so the site says Ask on WhatsApp", () => {
    expect(
      lowestPrice({ title: "Hair", image, items: [{ name: "Haircut", price: null }] }),
    ).toBeNull();
  });
});

describe("WhatsApp link format", () => {
  it("uses 923044509383 (digits only, no plus, no leading 0) and an encoded message", () => {
    const link = whatsappLink("Assalam o Alaikum, I would like to book.\nName: Ayesha");
    expect(link).toBe(
      "https://wa.me/923044509383?text=Assalam%20o%20Alaikum%2C%20I%20would%20like%20to%20book.%0AName%3A%20Ayesha",
    );
  });
  it("prefills the booking greeting by default", () => {
    expect(decodeURIComponent(whatsappLink().split("?text=")[1] ?? "")).toBe(
      "Assalam o Alaikum, I would like to book an appointment at ZB Beauty Studio.",
    );
  });
});
