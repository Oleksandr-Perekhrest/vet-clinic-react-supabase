// outsource dependencies
import { join } from "node:path";
import { readFileSync } from "node:fs";
import { it, expect, describe } from "vitest";

// local dependencies
import { colorGroups, radiusTokens } from "./tokens";

const themeCss = readFileSync(
    join(process.cwd(), "src/styles/theme.css"),
    "utf-8",
);

const allColorTokens = colorGroups.flatMap((g) => g.tokens);

describe("theme.css CSS variable coverage", () => {
    describe("color tokens", () => {
        it.each(allColorTokens)("declares $cssVar", (token) => {
            expect(themeCss).toContain(`${token.cssVar}:`);
        });
    });

    describe("radius tokens", () => {
        it.each(radiusTokens)("declares --radius-$name", (r) => {
            expect(themeCss).toContain(`--radius-${r.name}:`);
        });
    });
});
