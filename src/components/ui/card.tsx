// outsource dependencies
import { Slot } from "radix-ui";
import type * as React from "react";

// local dependencies
import { cn } from "@/lib/utils";

function Card({
    className,
    asChild = false,
    emphasis = false,
    selected = false,
    children,
    ...props
}: React.ComponentProps<"div"> & {
    asChild?: boolean;
    emphasis?: boolean;
    selected?: boolean;
}) {
    const Comp = asChild ? Slot.Root : "div";
    return (
        <Comp
            data-slot="card"
            // data-selected drives the CSS outline below; aria selection semantics
            // (aria-selected / role="option") belong on the parent container
            // (listbox / radiogroup) when cards are used as choices, not on the card itself
            data-selected={selected ? "" : undefined}
            className={cn(
                "bg-surface border-bold border-ink rounded-lg shadow-toy-lg p-6",
                "work:p-4",
                // shadow/border revert to calm in Work — skipped for emphasis cards
                !emphasis &&
                    "work:border-calm work:border-line-calm work:shadow-calm",
                // asChild: interactive hover lift + press-down + focus ring;
                // text-left w-full reset button defaults so content lays out like a div
                asChild && [
                    "text-left w-full cursor-pointer select-none",
                    "transition-[transform,box-shadow] duration-[120ms] ease-out",
                    "interactive:hover:-translate-x-0.5 interactive:hover:-translate-y-0.5",
                    "interactive:active:translate-x-1 interactive:active:translate-y-1 interactive:active:shadow-toy-sm",
                    "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring",
                    "focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas",
                ],
                // 3 px sunny outline — does not affect box size (not a border)
                selected &&
                    "[outline:3px_solid_var(--color-sunny)] [outline-offset:2px]",
                className,
            )}
            {...props}
        >
            {children}
        </Comp>
    );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-header"
            className={cn("flex flex-col gap-1.5", className)}
            {...props}
        />
    );
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-title"
            className={cn(
                "font-display text-heading work:text-title",
                className,
            )}
            {...props}
        />
    );
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
    return (
        <p
            data-slot="card-description"
            className={cn("text-body text-ink-muted", className)}
            {...props}
        />
    );
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-content"
            className={cn("pt-4", className)}
            {...props}
        />
    );
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="card-footer"
            className={cn("flex items-center gap-3 pt-4", className)}
            {...props}
        />
    );
}

export {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent,
    CardFooter,
};
