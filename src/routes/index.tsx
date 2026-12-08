// outsource dependencies
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
    component: () => (
        <>
            <h1>Pawspital</h1>
            <p>Vet clinic demo — coming soon.</p>
        </>
    ),
});
