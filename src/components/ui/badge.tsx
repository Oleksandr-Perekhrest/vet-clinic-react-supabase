// outsource dependencies
import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

// local dependencies
import { cn } from "@/lib/utils";

const badgeVariants = cva(
    "inline-flex items-center rounded-pill border-calm border-ink px-2.5 py-0.5 text-caption font-bold",
    {
        variants: {
            variant: {
                neutral: "bg-surface text-ink",
                info: "bg-sky text-ink",
                success: "bg-mint text-ink",
                attention: "bg-sunny text-ink",
                danger: "bg-berry text-white",
            },
        },
        defaultVariants: {
            variant: "neutral",
        },
    },
);

function Badge({
    className,
    variant,
    ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
    return (
        <span
            className={cn(badgeVariants({ variant }), className)}
            {...props}
        />
    );
}

export { Badge, badgeVariants };
