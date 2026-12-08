// outsource dependencies
import type * as React from "react";

// local dependencies
import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="skeleton"
            className={cn(
                "bg-surface-sunken rounded-sm animate-pulse motion-reduce:animate-none",
                className,
            )}
            {...props}
        />
    );
}

export { Skeleton };
