// outsource dependencies
import { StrictMode } from "react";
import { MotionConfig } from "motion/react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/nunito";
import "@fontsource-variable/fredoka";
import { RouterProvider } from "@tanstack/react-router";
import { QueryClientProvider } from "@tanstack/react-query";

// local dependencies
import "./index.css";
import { createAppRouter } from "./router";
import { createQueryClient } from "./lib/queryClient";

const queryClient = createQueryClient();
const router = createAppRouter(queryClient);

const rootElement = document.getElementById("root");
if (!rootElement) {
    throw new Error("Root element #root not found in the document.");
}

createRoot(rootElement).render(
    <StrictMode>
        <MotionConfig reducedMotion="user">
            <QueryClientProvider client={queryClient}>
                <RouterProvider router={router} />
            </QueryClientProvider>
        </MotionConfig>
    </StrictMode>,
);
