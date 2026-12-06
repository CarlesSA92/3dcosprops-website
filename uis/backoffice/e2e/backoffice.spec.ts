import { expect, test } from "@playwright/test";

for (const width of [320, 390, 1440]) {
  test(`backoffice preview works at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/backoffice/es");
    await expect(page.getByRole("heading", { name: "Panel de control" })).toBeVisible();
    await page.getByRole("link", { name: "Switch to English" }).click();
    await expect(page).toHaveURL(/\/backoffice\/en$/);
    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await page.getByRole("link", { name: "Cambiar a Español" }).click();
    await expect(page.getByRole("heading", { name: "Panel de control" })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.getByText("Vista previa · Datos de ejemplo")).toBeVisible();
    await expect(page.getByRole("button", { name: "Nuevo producto — Próximamente" })).toHaveAttribute("aria-disabled", "true");
    await page.getByRole("heading", { name: "Evolución de ventas" }).scrollIntoViewIfNeeded();
    await expect(page.getByText("Sem 4", { exact: true })).toBeInViewport();
    await page.getByRole("button", { name: "Semana" }).click();
    await expect(page.getByRole("img", { name: "Evolución de ventas: Semana · Ejemplo" })).toBeVisible();
    await page.getByRole("button", { name: "Año" }).click();
    await expect(page.getByRole("img", { name: "Evolución de ventas: Año · Ejemplo" })).toBeVisible();
    if (width < 1024) {
      await page.getByText("Menú", { exact: true }).click();
    }
    await expect(page.getByRole("navigation", { name: "Navegación" }).getByText("Gestión de usuarios")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.getByRole("link", { name: "Mi perfil" })).toHaveAttribute("href", "http://localhost:3000/es/profile");
  });
}

test("future navigation and actions show hover and focus without navigating", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/backoffice/es");
  const sales = page.getByRole("navigation", { name: "Navegación" }).getByRole("button", { name: "Ventas — Próximamente" });
  await sales.hover();
  await expect(sales).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(sales).toHaveCSS("color", "rgb(13, 13, 13)");
  await expect(sales).not.toHaveCSS("box-shadow", "none");
  await sales.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/backoffice\/es$/);

  const product = page.getByRole("button", { name: "Nuevo producto — Próximamente" });
  await product.hover();
  await expect(product).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await product.focus();
  await expect(product).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/backoffice\/es$/);
});

test("KPI cards show the services hover effect", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/backoffice/es");
  const card = page.getByText("Ventas brutas", { exact: true }).locator("..");
  await expect.poll(() => card.evaluate((element) => getComputedStyle(element, "::after").opacity)).toBe("0");
  await card.hover();
  await expect.poll(() => card.evaluate((element) => getComputedStyle(element, "::after").opacity)).toBe("1");
});