// outsource dependencies
import { createRouter } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";

// local dependencies
import { routeTree } from "./routeTree.gen";

export const routerDefaults = {
    defaultPreload: "intent" as const,
    defaultPreloadStaleTime: 0,
};

export function createAppRouter(queryClient: QueryClient) {
    return createRouter({
        routeTree,
        ...routerDefaults,
        context: { queryClient },
    });
}

declare module "@tanstack/react-router" {
    interface Register {
        router: ReturnType<typeof createAppRouter>;
    }
}
