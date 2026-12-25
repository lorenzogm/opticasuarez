import { expect } from "@playwright/test";
import { test } from "./fixtures";

test.describe("Landing Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.waitForLoadState("networkidle");
  });

  // TC-LAND-01
  test("homepage loads with correct title", async ({ page }) => {
    await expect(page).toHaveTitle(/Óptica Suárez/);
  });

  // TC-LAND-02
  test("hero section renders with carousel controls", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: "Next slide" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Previous slide" })
    ).toBeVisible();
  });

  test("mobile hero keeps its content and touch controls separate", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.reload();
    const hero = page.locator("section").filter({ has: page.locator("h1") });
    const heading = hero.locator("h1");
    const subtitle = hero.locator("h1 + p");
    const cta = hero.getByRole("link", { name: /servicios/i });
    const header = page.locator("header");
    const controls = hero.getByRole("button");

    await expect(heading).toBeVisible();
    await expect(subtitle).toBeVisible();
    await expect(cta).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Pedir cita" }).first()
    ).toHaveAttribute("href", "/cita");
    await expect(
      hero.getByRole("link", { name: /Llamar Bulevar/ })
    ).toHaveAttribute("href", "tel:+34953093062");
    await expect(
      hero.getByRole("link", { name: /Llamar Centro/ })
    ).toHaveAttribute("href", "tel:+34953223180");

    const headerBox = await header.boundingBox();
    const contentBoxes = await Promise.all(
      [
        heading,
        subtitle,
        cta,
        hero.getByRole("link", { name: /Llamar Bulevar/ }),
        hero.getByRole("link", { name: /Llamar Centro/ }),
      ].map((element) => element.boundingBox())
    );
    if (!headerBox || contentBoxes.some((box) => !box)) {
      throw new Error("Mobile hero content is missing");
    }
    for (const box of contentBoxes) {
      if (!box) {
        throw new Error("Mobile hero content is missing");
      }
      expect(box.y).toBeGreaterThanOrEqual(headerBox.y + headerBox.height);
      expect(box.y + box.height).toBeLessThanOrEqual(844);
    }
    await expect(controls).toHaveCount(5);
    for (const control of await controls.all()) {
      const box = await control.boundingBox();
      if (!box) {
        throw new Error("Carousel control is missing");
      }
      expect(box.width).toBeGreaterThanOrEqual(24);
      expect(box.height).toBeGreaterThanOrEqual(24);
      for (const content of contentBoxes) {
        if (!content) {
          throw new Error("Mobile hero content is missing");
        }
        expect(
          box.x + box.width <= content.x ||
            content.x + content.width <= box.x ||
            box.y + box.height <= content.y ||
            content.y + content.height <= box.y
        ).toBe(true);
      }
    }
  });

  // TC-LAND-03
  test("services grid shows service cards", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "VISIÓN BINOCULAR", exact: true })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "TERAPIA VISUAL", exact: true })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "CONTACTOLOGÍA", exact: true })
    ).toBeVisible();
  });

  // TC-LAND-04
  test("page has exactly one H1", async ({ page }) => {
    const h1Count = await page.locator("h1").count();
    expect(h1Count).toBe(1);
  });

  // TC-LAND-05
  test("WhatsApp contact link is visible", async ({ page }) => {
    await expect(page.getByRole("link", { name: /WhatsApp/i })).toBeVisible();
  });

  // TC-LAND-06
  test("locations section renders", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /DÓNDE ESTAMOS/i })
    ).toBeVisible();
  });

  // TC-LAND-07
  test("book appointment CTA renders", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: /Reserva tu cita/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Reservar Cita/i })
    ).toBeVisible();
  });
});
