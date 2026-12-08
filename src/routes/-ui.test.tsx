// outsource dependencies
import { it, expect, describe } from "vitest";

// local dependencies
import { colorGroups } from "../components/showcase/tokens";
import { renderWithRouter } from "../../test/renderWithRouter";

const allColorTokens = colorGroups.flatMap((g) => g.tokens);

describe("UIPage (/ui)", () => {
    it("renders page h1, h2 Foundations, and labels the section by its heading", async () => {
        const { getByRole } = await renderWithRouter("/ui");

        expect(
            getByRole("heading", { level: 1, name: "Pawspital UI" }),
        ).toBeInTheDocument();
        expect(
            getByRole("heading", { level: 2, name: "Foundations" }),
        ).toBeInTheDocument();
        expect(
            getByRole("region", { name: "Foundations" }),
        ).toBeInTheDocument();
    });

    it("renders every color token name", async () => {
        const { getByText } = await renderWithRouter("/ui");

        for (const token of allColorTokens) {
            expect(getByText(token.name)).toBeInTheDocument();
        }
    });

    it("renders the four color group labels and Typography, Radius, Shadows & borders headings", async () => {
        const { getByRole, getByText } = await renderWithRouter("/ui");

        expect(getByText("Surfaces & text")).toBeInTheDocument();
        expect(getByText("Fills")).toBeInTheDocument();
        expect(getByText("Tints")).toBeInTheDocument();
        expect(getByText("Pet illustrations")).toBeInTheDocument();
        expect(
            getByRole("heading", { name: "Typography" }),
        ).toBeInTheDocument();
        expect(getByRole("heading", { name: "Radius" })).toBeInTheDocument();
        expect(
            getByRole("heading", { name: "Shadows & borders" }),
        ).toBeInTheDocument();
    });

    it("nav link Foundations points to #foundations", async () => {
        const { getByRole } = await renderWithRouter("/ui");

        expect(getByRole("link", { name: "Foundations" })).toHaveAttribute(
            "href",
            "#foundations",
        );
    });
});
