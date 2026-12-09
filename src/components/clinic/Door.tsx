// outsource dependencies
import type { ReactNode } from "react";

// local dependencies
import { cn } from "@/lib/utils";

type DoorColor = "coral" | "mint" | "sky" | "sunny";
type DoorSize = "lg" | "sm";
type DoorState = "closed" | "open" | "highlighted";

type DoorProps = {
    color: DoorColor;
    size?: DoorSize;
    state?: DoorState;
    doorknob?: boolean;
    children?: ReactNode;
    className?: string;
};

const COLOR_BG: Record<DoorColor, string> = {
    coral: "bg-coral",
    mint: "bg-mint",
    sky: "bg-sky",
    sunny: "bg-sunny",
};

export function Door({
    color,
    size = "lg",
    state = "closed",
    doorknob = true,
    children,
    className,
}: DoorProps) {
    const isLarge = size === "lg";

    return (
        <div
            data-state={state}
            className={cn(
                "relative box-border border-bold border-ink text-ink",
                COLOR_BG[color],
                isLarge
                    ? "flex min-h-[340px] flex-col items-center gap-4 rounded-[140px_140px_22px_22px] px-6 pb-6 pt-8 text-center shadow-toy-lg"
                    : "flex h-[70px] w-[58px] items-end justify-center rounded-[29px_29px_8px_8px] pb-2 shadow-toy work:border-calm work:border-line-calm work:shadow-calm",
                state === "highlighted" && "ring-4 ring-sunny ring-offset-0",
                state === "open" && !isLarge && "ring-2 ring-sunny",
                className,
            )}
        >
            {children}
            {doorknob ? (
                <span
                    aria-hidden="true"
                    className={cn(
                        "absolute rounded-pill border-ink bg-sunny",
                        isLarge
                            ? "right-4 top-[58%] h-4 w-4 border-bold"
                            : "right-1.5 top-[58%] h-2 w-2 border-calm",
                    )}
                />
            ) : null}
        </div>
    );
}
