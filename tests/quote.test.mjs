import test from "node:test";
import assert from "node:assert/strict";
import { quoteSchema, formatQuote } from "../src/features/quotes/quote.ts";
import { whatsappUrl } from "../src/config/contact.ts";
import { menus, estimateMenu, formatCop, menuInquiry } from "../src/features/quotes/menus.ts";
test("cada menú calcula un importe por asistente y comparte sus momentos", () => {
  assert.deepEqual(
    menus.map((menu) => menu.courses.length),
    [5, 6, 7, 8],
  );
  for (const menu of menus) {
    for (const invalid of ["", "0", "-2", "1.5", "2e4", "99999999999999999"])
      assert.equal(estimateMenu(menu, invalid), null);
    const quote = estimateMenu(menu, "15");
    assert.deepEqual(quote, { guests: 15, total: 15 * menu.pricePerGuest });
    const message = menuInquiry(menu, quote);
    assert.ok(message.includes(formatCop(quote.total)));
    assert.ok(menu.courses.every((course) => message.includes(course)));
  }
});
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
