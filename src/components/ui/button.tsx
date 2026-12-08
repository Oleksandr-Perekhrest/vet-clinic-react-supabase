// outsource dependencies
import { Slot } from "radix-ui";
import type * as React from "react";
import { LoaderCircle } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

// local dependencies
import { cn } from "@/lib/utils";

const buttonVariants = cva(
    [
        "relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap select-none cursor-pointer",
        "font-display font-semibold border-bold border-ink rounded-md shadow-toy",
        "text-(--btn-fg)",
        "transition-[transform,box-shadow,background-color,filter] duration-[120ms] ease-out",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring",
        "focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas",
        "disabled:opacity-45 disabled:shadow-none disabled:cursor-not-allowed",
        "data-[loading]:opacity-100 data-[loading]:cursor-wait",
        // reveal spinner, hide other icons
        "data-[loading]:[&>[data-spinner]]:block",
        "data-[loading]:[&>svg:not([data-spinner])]:hidden",
        // no leading icon: hide text (keep width) and center spinner absolutely
        "data-[loading]:not-has-[>svg:not([data-spinner])]:text-transparent",
        "data-[loading]:not-has-[>svg:not([data-spinner])]:[&>[data-spinner]]:absolute",
        "data-[loading]:not-has-[>svg:not([data-spinner])]:[&>[data-spinner]]:left-1/2",
        "data-[loading]:not-has-[>svg:not([data-spinner])]:[&>[data-spinner]]:-translate-x-1/2",
        "data-[loading]:not-has-[>svg:not([data-spinner])]:[&>[data-spinner]]:top-1/2",
        "data-[loading]:not-has-[>svg:not([data-spinner])]:[&>[data-spinner]]:-translate-y-1/2",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-5 [&_svg]:[stroke-width:2.25]",
    ],
    {
        variants: {
            variant: {
                primary: [
                    "[--btn-fg:var(--color-ink)] bg-coral",
                    "enabled:hover:bg-coral-hover enabled:hover:-translate-x-px enabled:hover:-translate-y-px",
                    "enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-pressed",
                ],
                secondary: [
                    "[--btn-fg:var(--color-ink)] bg-surface",
                    "enabled:hover:bg-surface-sunken enabled:hover:-translate-x-px enabled:hover:-translate-y-px",
                    "enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-pressed",
                ],
                confirm: [
                    "[--btn-fg:var(--color-ink)] bg-mint",
                    "enabled:hover:brightness-105 enabled:hover:-translate-x-px enabled:hover:-translate-y-px",
                    "enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-pressed",
                ],
                danger: [
                    "[--btn-fg:var(--color-white)] bg-berry",
                    "enabled:hover:brightness-110 enabled:hover:-translate-x-px enabled:hover:-translate-y-px",
                    "enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-pressed",
                ],
                ghost: [
                    "[--btn-fg:var(--color-ink)] bg-transparent border-transparent shadow-none",
                    "enabled:hover:bg-surface-sunken",
                ],
            },
            size: {
                sm: "h-9 px-3 text-[15px]",
                md: "h-11 px-5 text-[16px]",
                lg: "h-13 px-6 text-[18px]",
                icon: "size-11",
            },
        },
        defaultVariants: {
            variant: "primary",
            size: "md",
        },
    },
);

function Button({
    className,
    variant,
    size,
    asChild = false,
    loading = false,
    disabled,
    children,
    ...props
}: React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean;
        loading?: boolean;
    }) {
    const Comp = asChild ? Slot.Root : "button";

    if (
        import.meta.env.DEV &&
        size === "icon" &&
        !props["aria-label"] &&
        !props["aria-labelledby"]
    ) {
        console.warn(
            "[Button] icon size requires an aria-label or aria-labelledby prop for accessibility.",
        );
    }

    return (
        <Comp
            data-slot="button"
            data-loading={loading || undefined}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            className={cn(buttonVariants({ variant, size }), className)}
            {...props}
        >
            {loading && (
                <LoaderCircle
                    data-spinner=""
                    aria-hidden="true"
                    className="hidden animate-spin motion-reduce:animate-none"
                    style={{ color: "var(--btn-fg)" }}
                />
            )}
            {/*
             * Slot.Slottable marks children as the target for Slot.Root prop-merging.
             * When asChild is false (plain <button>), Slottable is a passthrough noop.
             * This keeps the spinner as a sibling outside the slotted element so that
             * Slot.Root can merge button props onto a single React element.
             */}
            <Slot.Slottable>{children}</Slot.Slottable>
        </Comp>
    );
}

export { Button, buttonVariants };
