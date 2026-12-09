// outsource dependencies
import type { ReactNode } from "react";
import { PawPrint } from "lucide-react";

// local dependencies
import { cn } from "@/lib/utils";
import type { UseHoldToConfirmResult } from "./useHoldToConfirm";

type HoldHandleProps = {
    handlers: UseHoldToConfirmResult["handlers"];
    label: string;
    variant?: "badge" | "tool";
    icon?: ReactNode;
    pawBadge?: boolean;
    disabled?: boolean;
    describedById?: string;
    className?: string;
};

export function HoldHandle({
    handlers,
    label,
    variant = "tool",
    icon,
    pawBadge,
    disabled,
    describedById,
    className,
}: HoldHandleProps) {
    const isBadge = variant === "badge";
    const showPaw = pawBadge ?? !isBadge;

    return (
        <span className={cn("relative inline-flex", className)}>
            <button
                type="button"
                aria-label={label}
                aria-describedby={describedById}
                disabled={disabled}
                {...handlers}
                className={cn(
                    "border-bold border-ink text-ink select-none touch-none",
                    "shadow-toy-sm active:translate-x-px active:translate-y-px active:shadow-pressed",
                    "disabled:cursor-not-allowed disabled:opacity-60",
                    "flex items-center justify-center",
                    isBadge
                        ? "h-11 w-11 cursor-pointer rounded-pill bg-sunny"
                        : "h-16 w-16 cursor-grab rounded-md bg-sunny-tint",
                )}
            >
                {icon ?? <PawPrint className={isBadge ? "size-5" : "size-8"} />}
            </button>
            {showPaw ? (
                <span
                    aria-hidden="true"
                    className="absolute -top-2.5 -right-2.5 flex h-6 w-6 items-center justify-center rounded-pill border-calm border-ink bg-sunny"
                >
                    <PawPrint className="size-3.5" />
                </span>
            ) : null}
        </span>
    );
}
