// outsource dependencies
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
    createRouter,
    RouterProvider,
    createMemoryHistory,
} from "@tanstack/react-router";

// local dependencies
import { routerDefaults } from "../src/router";
import { routeTree } from "../src/routeTree.gen";

export async function renderWithRouter(initialPath = "/") {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
    });

    const history = createMemoryHistory({ initialEntries: [initialPath] });

    const router = createRouter({
        routeTree,
        ...routerDefaults,
        history,
        context: { queryClient },
    });

    const user = userEvent.setup();

    // Load the router so it resolves the initial URL before the first render
    await router.load();

    const result = render(
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
        </QueryClientProvider>,
    );

    return { ...result, router, user };
}
