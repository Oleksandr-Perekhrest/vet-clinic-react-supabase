// outsource dependencies
import { Slot } from "radix-ui";
import type * as React from "react";
import { LoaderCircle } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";

// local dependencies
import { cn } from "@/lib/utils";

const buttonVariants = cva(
    [
        "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap select-none cursor-pointer",
        "font-display font-semibold border-bold border-ink rounded-md shadow-toy",
        "transition-[transform,box-shadow,background-color] duration-[120ms] ease-out",
        "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring",
        "focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas",
        "disabled:opacity-45 disabled:shadow-none disabled:cursor-not-allowed",
        "data-[loading]:opacity-100 data-[loading]:cursor-wait data-[loading]:shadow-none",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:size-5 [&_svg]:[stroke-width:2.25]",
    ],
    {
        variants: {
            variant: {
                primary: [
                    "bg-coral text-ink",
                    "enabled:hover:bg-coral-hover enabled:hover:-translate-x-px enabled:hover:-translate-y-px",
                    "enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-pressed",
                ],
                secondary: [
                    "bg-surface text-ink",
                    "enabled:hover:bg-surface-sunken enabled:hover:-translate-x-px enabled:hover:-translate-y-px",
                    "enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-pressed",
                ],
                confirm: [
                    "bg-mint text-ink",
                    "enabled:hover:brightness-105 enabled:hover:-translate-x-px enabled:hover:-translate-y-px",
                    "enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-pressed",
                ],
                danger: [
                    "bg-berry text-white",
                    "enabled:hover:brightness-110 enabled:hover:-translate-x-px enabled:hover:-translate-y-px",
                    "enabled:active:translate-x-[3px] enabled:active:translate-y-[3px] enabled:active:shadow-pressed",
                ],
                ghost: [
                    "bg-transparent border-transparent shadow-none text-ink",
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
    const isIconOnly = size === "icon";

    if (import.meta.env.DEV && isIconOnly && !props["aria-label"]) {
        console.warn(
            "[Button] icon size requires an aria-label prop for accessibility.",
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
                <LoaderCircle className="animate-spin motion-reduce:animate-none" />
            )}
            {isIconOnly && loading ? null : children}
        </Comp>
    );
}

export { Button, buttonVariants };
