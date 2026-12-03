import test from "node:test";
import assert from "node:assert/strict";
import { quoteSchema, formatQuote } from "../src/features/quotes/quote.ts";
import { whatsappUrl } from "../src/config/contact.ts";
const quote = {
  name: "María Sol",
  phone: "+57 300 000 0000",
  email: "",
  event: "Otra ocasión",
  date: "2028-02-29",
  location: "Lugar del evento",
  guests: "8",
  preference: "sorpresa",
  comments: "",
};
const schema = quoteSchema("2028-02-01");
test("acepta una fecha bisiesta y omite los campos opcionales vacíos", () => {
  assert.ok(schema.safeParse(quote).success);
  assert.match(formatQuote(quote), /29\/02\/2028/);
  assert.doesNotMatch(formatQuote(quote), /Correo:|Comentarios:/);
});
test("rechaza fechas imposibles o pasadas, tipos y cantidades incorrectas", () => {
  for (const [key, values] of Object.entries({
    date: ["2027-02-29", "2028-01-31", ""],
    guests: ["0", "1.2", "-4"],
    phone: ["++++12345678", "123", "abc"],
    preference: ["otra"],
    email: ["sin-arroba"],
    name: [" "],
    event: [""],
    location: [""],
  })) {
    for (const value of values)
      assert.equal(schema.safeParse({ ...quote, [key]: value }).success, false, key);
  }
});
test("solo prepara WhatsApp con número internacional válido y escapa el mensaje", () => {
  for (const number of ["", "abc", "00123"]) assert.equal(whatsappUrl(number, "hola"), undefined);
  const message = "Hola & gracias\n🌱";
  assert.equal(new URL(whatsappUrl("12345678901", message)).searchParams.get("text"), message);
});
