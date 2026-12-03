import { expect, test } from "@playwright/test";
for (const width of [360, 390, 768, 1024, 1440, 1920]) {
  test(`inicio y cotización a ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    const footer = page.getByRole("contentinfo");
    const chat = await footer
      .getByRole("link", { name: "Conversar por WhatsApp" })
      .getAttribute("href");
    expect(new URL(chat!).searchParams.get("text")).toContain("cómo puedo cotizar mi evento");
    await expect(
      footer.getByRole("link", { name: "Ver Alma de Fuego en Instagram" }),
    ).toHaveAttribute("href", "https://www.instagram.com/almadifuego/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Hay momentos");
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator(".moments-photo img")).toHaveCSS("object-fit", "contain");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await expect(page.locator(".hero-photo")).toHaveAttribute("src", /tabla-de-costillas/);
    await expect(page.getByRole("button", { name: "Imagen siguiente" })).toHaveCount(0);
    const nav = page.getByRole("navigation", { name: "Principal" });
    if (width <= 840) await page.getByRole("button", { name: "Abrir menú" }).click();
    await expect(nav.getByRole("link", { name: "Contacto", exact: true })).toHaveAttribute(
      "href",
      chat!,
    );
    await expect(footer.getByRole("link", { name: "Contacto", exact: true })).toHaveAttribute(
      "href",
      chat!,
    );
    await nav.getByRole("link", { name: "Galería" }).click();
    await expect(page).toHaveURL(/#galeria$/);
    const tile = page.getByRole("button", { name: "Ampliar: Choripanes para compartir" });
    await tile.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(dialog.getByRole("heading")).toHaveText("El servicio a la mesa");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(tile).toBeFocused();
    const question = page.getByText("¿Puedo personalizar los platos?", { exact: true });
    await question.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByText("Sí. Puedes proponer sabores", { exact: false })).toBeVisible();
    await page.getByRole("link", { name: "Diseñar mi experiencia" }).nth(1).click();
    await expect(page.getByRole("heading", { name: "Próximamente" })).toBeVisible();
    await expect(page.locator("form")).toHaveCount(0);
    await expect(page.getByRole("link", { name: "Contactar por WhatsApp" })).toHaveAttribute(
      "href",
      chat!,
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
  });
}
/* Prueba de la integración conservada para reactivar junto con QuoteForm.
test("prepara, permite revisar y retira el resumen cuando cambian los datos", async ({ page }) => {
  await page.goto("/contacto");
  await page.getByRole("button", { name: "Preparar mi solicitud" }).click();
  await expect(page.getByLabel("Nombre completo")).toBeFocused();
  await expect(page.getByText("Escribe tu nombre completo.")).toBeVisible();
  await page.getByLabel("Nombre completo").fill("Nombre de prueba");
  await page.getByLabel("Número de contacto").fill("3000000000");
  await page.getByLabel("Tipo de evento").selectOption("Otra ocasión");
  await page.getByLabel("Fecha estimada").fill("2099-05-13");
  await page.getByLabel("Ubicación o municipio").fill("Lugar de prueba");
  await page.getByLabel("Cantidad aproximada de invitados").fill("12");
  await page.getByRole("button", { name: "Preparar mi solicitud" }).click();
  await expect(page.getByRole("heading", { name: "Tu solicitud está preparada." })).toBeVisible();
  await expect(page.locator("pre")).toContainText("Invitados aproximados: 12");
  const quoteLink = await page
    .getByRole("link", { name: "Continuar a WhatsApp" })
    .getAttribute("href");
  const destination = new URL(quoteLink!);
  expect(destination.pathname).toBe(
    "/" + (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "573137885183"),
  );
  expect(destination.searchParams.get("text")).toBe(await page.locator("pre").textContent());
  await page.getByLabel("Cantidad aproximada de invitados").fill("15");
  await expect(page.locator("pre")).toHaveCount(0);
});

*/
test("los siete videos de galería se reproducen", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const tiles = page.getByRole("button", { name: /^Reproducir: / });
  await expect(tiles).toHaveCount(7);
  for (let i = 0; i < 7; i++) {
    await tiles.nth(i).click();
    const video = page.getByRole("dialog").locator("video");
    await expect
      .poll(() => video.evaluate((el) => el instanceof HTMLVideoElement && el.currentTime))
      .toBeGreaterThan(0);
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toBeHidden();
  }
});

test("las cuatro fotos nuevas se pueden abrir a tamaño completo", async ({ page }) => {
  await page.goto("/#galeria");
  for (const caption of [
    "Costillas para compartir",
    "Dentro del barril",
    "El equipo en acción",
    "Un encuentro en el evento",
  ]) {
    await page.getByRole("button", { name: "Ampliar: " + caption }).click();
    const photo = page.getByRole("dialog").getByRole("img");
    await expect
      .poll(() =>
        photo.evaluate(
          (el) => el instanceof HTMLImageElement && el.complete && el.naturalWidth > 0,
        ),
      )
      .toBe(true);
    await page.keyboard.press("Escape");
  }
});
