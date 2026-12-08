// outsource dependencies
import { test, expect } from "@playwright/test";

test("UI showcase: h1, CSS tokens and canvas hex swatch", async ({ page }) => {
    await page.goto("/ui");

    await expect(
        page.getByRole("heading", { name: "Pawspital UI", level: 1 }),
    ).toBeVisible();

    const cssVars = await page.evaluate(() => {
        const style = getComputedStyle(document.documentElement);
        return {
            canvas: style.getPropertyValue("--color-canvas").trim(),
            petTan: style.getPropertyValue("--color-pet-tan").trim(),
            radiusPill: style.getPropertyValue("--radius-pill").trim(),
        };
    });

    expect(cssVars.canvas).toBe("#fff7e8");
    expect(cssVars.petTan).toBe("#f2b279");
    expect(cssVars.radiusPill).toBe("999px");

    await expect(page.getByText("#fff7e8").first()).toBeVisible();
});
