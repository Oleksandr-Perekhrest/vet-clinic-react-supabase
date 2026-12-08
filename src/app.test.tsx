// outsource dependencies
import { it, expect, describe } from "vitest";

// local dependencies
import { renderWithRouter } from "../test/renderWithRouter";

describe("App routing", () => {
    it('renders the "Pawspital" heading on "/"', async () => {
        const { getByRole } = await renderWithRouter("/");

        expect(getByRole("heading", { name: "Pawspital" })).toBeInTheDocument();
    });

    it('renders "Page not found" on unknown path; "Go home" navigates to "/"', async () => {
        const { findByRole, getByRole, router, user } =
            await renderWithRouter("/abc");

        expect(
            getByRole("heading", { name: "Page not found" }),
        ).toBeInTheDocument();

        await user.click(getByRole("link", { name: "Go home" }));

        const homeHeading = await findByRole("heading", { name: "Pawspital" });
        expect(homeHeading).toBeInTheDocument();
        expect(router.state.location.pathname).toBe("/");
    });
});
