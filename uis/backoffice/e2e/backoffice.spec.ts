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
  const sales = page.getByRole("navigation", { name: "Navegación" }).getByRole("button", { name: "Portfolio y media — Próximamente" });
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
  await expect(card).toHaveCSS("border-radius", "8px");
  await expect(page.getByRole("button", { name: "Nuevo producto — Próximamente" })).toHaveCSS("border-radius", "0px");
  await expect.poll(() => card.evaluate((element) => getComputedStyle(element, "::after").opacity)).toBe("0");
  await card.hover();
  await expect.poll(() => card.evaluate((element) => getComputedStyle(element, "::after").opacity)).toBe("1");
});

test("dashboard panels highlight their borders on hover", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/backoffice/es");
  for (const heading of ["Panel de control", "Evolución de ventas", "Ventas recientes", "Encargos recibidos"]) {
    const panel = page.getByRole("heading", { name: heading }).locator("xpath=ancestor::section[1]");
    const initialBorder = await panel.evaluate((element) => getComputedStyle(element).borderTopColor);
    await panel.hover();
    await expect.poll(() => panel.evaluate((element) => getComputedStyle(element).borderTopColor)).not.toBe(initialBorder);
  }
});

for (const width of [320, 390, 1440]) {
  test(`sales overview and order details work at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/backoffice/es");
    if (width < 1024) await page.getByText("Menú", { exact: true }).click();
    await page.getByRole("navigation", { name: "Navegación" }).getByRole("link", { name: "Ventas" }).click();
    await expect(page).toHaveURL(/\/backoffice\/es\/sales$/);
    await expect(page.getByRole("heading", { name: "Productos más vendidos" })).toBeVisible();
    await expect(page.getByText("Importe de pedidos", { exact: true }).locator("..")).toHaveCSS("border-radius", "8px");
    for (const section of ["Productos más vendidos", "Productos con más interés", "Rendimiento del catálogo", "Actividad reciente"]) {
      const region = page.getByRole("region", { name: section });
      await expect(region).toHaveCSS("border-radius", "8px");
      await expect(region).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
    }
    await page.getByRole("tab", { name: "Todos los pedidos" }).click();
    await expect(page.getByRole("button", { name: /Ver detalles:/ })).toHaveCount(4);
    const details = page.getByRole("button", { name: "Ver detalles: PED-2026-0142" });
    await details.click();
    const dialog = page.getByRole("dialog", { name: "Detalle del pedido" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Kit de casco personalizado")).toBeVisible();
    await expect(dialog.getByText("Archivo de modelo 3D")).toBeVisible();
    await expect(dialog.getByText("alex@example.com")).toBeVisible();
    await expect(dialog.getByText(/182,00/)).toBeVisible();
    await expect(dialog.getByText(/12,00/)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();
    await expect(details).toBeFocused();
    await page.getByLabel("Buscar por pedido o cliente").fill("Sam");
    await expect(page.getByRole("button", { name: /Ver detalles:/ })).toHaveCount(1);
    await page.getByLabel("Filtrar por estado").selectOption("delivered");
    await expect(page.getByRole("status")).toHaveText("No se han encontrado pedidos.");
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.getByRole("link", { name: "Switch to English" }).click();
    await expect(page).toHaveURL(/\/backoffice\/en\/sales$/);
    await expect(page.getByRole("heading", { name: "Sales", exact: true })).toBeVisible();
  });
}