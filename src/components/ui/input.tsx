// outsource dependencies
import type * as React from "react";

// local dependencies
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
    return (
        <input
            type={type}
            data-slot="input"
            className={cn(
                "h-11 w-full min-w-0 rounded-md bg-surface px-3.5 text-body text-ink placeholder:text-ink-muted outline-none transition-colors",
                "border-bold border-ink",
                "work:border-calm work:border-line-calm",
                "interactive:hover:border-ink",
                "focus-visible:ring-[3px] focus-visible:ring-focus-ring focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas",
                "disabled:bg-surface-sunken disabled:text-ink-muted disabled:cursor-not-allowed",
                "aria-invalid:border-berry aria-invalid:bg-berry-tint",
                className,
            )}
            {...props}
        />
    );
}

export { Input };
