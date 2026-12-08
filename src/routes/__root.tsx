// outsource dependencies
import type { QueryClient } from "@tanstack/react-query";
import {
    Link,
    Outlet,
    createRootRouteWithContext,
} from "@tanstack/react-router";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()(
    {
        component: function RootLayout() {
            return <Outlet />;
        },
        notFoundComponent: function NotFound() {
            return (
                <>
                    <h1>Page not found</h1>
                    <Link to="/">Go home</Link>
                </>
            );
        },
    },
);
