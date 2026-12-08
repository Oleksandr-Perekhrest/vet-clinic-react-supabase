// outsource dependencies
import { devices, defineConfig } from "@playwright/test";

export default defineConfig({
    testDir: "./e2e",
    fullyParallel: true,
    forbidOnly: !!process.env["CI"],
    retries: 0,
    reporter: process.env["CI"]
        ? [["list"], ["html", { open: "never" }]]
        : "list",
    use: {
        baseURL: "http://localhost:4173",
        trace: "retain-on-failure",
    },
    projects: [
        {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
        },
    ],
    webServer: {
        command: "pnpm build && pnpm preview --port 4173 --strictPort",
        url: "http://localhost:4173",
        reuseExistingServer: !process.env["CI"],
        timeout: 120_000,
    },
});
