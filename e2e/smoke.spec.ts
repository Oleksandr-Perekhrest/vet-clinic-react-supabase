// outsource dependencies
import { test, expect } from "@playwright/test";

test("home page shows Pawspital heading and title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle("Pawspital");
    await expect(
        page.getByRole("heading", { name: "Pawspital" }),
    ).toBeVisible();
});

test("unknown route shows not-found heading; Go home returns to /", async ({
    page,
}) => {
    await page.goto("/abc");
    await expect(
        page.getByRole("heading", { name: "Page not found" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Go home" }).click();
    await expect(page).toHaveURL("/");
    await expect(
        page.getByRole("heading", { name: "Pawspital" }),
    ).toBeVisible();
});
