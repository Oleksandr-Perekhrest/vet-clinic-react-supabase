// outsource dependencies
import { PawPrint } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useRef, useState, useEffect, useCallback } from "react";
import type { ReactNode, PointerEvent, KeyboardEvent } from "react";

// local dependencies
import { cn } from "@/lib/utils";

const HOLD_DURATION_MS = 1500;

type HoldToConfirmProps = {
    onConfirm: () => void;
    label: string;
    variant?: "badge" | "tool";
    icon?: ReactNode;
    pawBadge?: boolean;
    disabled?: boolean;
    className?: string;
};

export function HoldToConfirm({
    onConfirm,
    label,
    variant = "tool",
    icon,
    pawBadge = true,
    disabled,
    className,
}: HoldToConfirmProps) {
    const shouldReduce = useReducedMotion();
    const [progress, setProgress] = useState(0);
    const [holding, setHolding] = useState(false);
    const rafRef = useRef<number | null>(null);
    const startRef = useRef<number | null>(null);
    const keyDownRef = useRef(false);

    const stop = useCallback(() => {
        if (rafRef.current !== null) {
            cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
        }
        startRef.current = null;
        setHolding(false);
        setProgress(0);
    }, []);

    useEffect(() => stop, [stop]);

    const start = useCallback(() => {
        if (disabled || startRef.current !== null) return;
        setHolding(true);
        startRef.current = performance.now();
        const tick = (now: number) => {
            if (startRef.current === null) return;
            const elapsed = now - startRef.current;
            const next = Math.min(1, elapsed / HOLD_DURATION_MS);
            setProgress(next);
            if (next >= 1) {
                stop();
                onConfirm();
                return;
            }
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
    }, [disabled, onConfirm, stop]);

    const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
        if (event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        start();
    };

    const onPointerUp = (event: PointerEvent<HTMLButtonElement>) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
        }
        stop();
    };

    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        if (keyDownRef.current) return;
        keyDownRef.current = true;
        start();
    };

    const onKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        keyDownRef.current = false;
        stop();
    };

    const secondsLeft = (HOLD_DURATION_MS * (1 - progress)) / 1000;

    const isBadge = variant === "badge";

    return (
        <span
            className={cn("inline-flex flex-col items-center gap-2", className)}
        >
            <span className="relative inline-flex">
                <button
                    type="button"
                    aria-label={label}
                    disabled={disabled}
                    onPointerDown={onPointerDown}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                    onPointerLeave={(event) => {
                        if (holding) {
                            if (
                                event.currentTarget.hasPointerCapture(
                                    event.pointerId,
                                )
                            ) {
                                event.currentTarget.releasePointerCapture(
                                    event.pointerId,
                                );
                            }
                            stop();
                        }
                    }}
                    onKeyDown={onKeyDown}
                    onKeyUp={onKeyUp}
                    onBlur={() => {
                        keyDownRef.current = false;
                        stop();
                    }}
                    className={cn(
                        "relative overflow-hidden border-bold border-ink text-ink select-none touch-none",
                        "shadow-toy-sm active:translate-x-px active:translate-y-px active:shadow-pressed",
                        "disabled:cursor-not-allowed disabled:opacity-60",
                        "work:shadow-calm work:border-calm work:border-line-calm",
                        isBadge
                            ? "h-11 w-11 rounded-pill bg-sunny cursor-pointer"
                            : "h-16 w-16 rounded-md bg-sunny-tint cursor-grab",
                    )}
                >
                    {/* fill that grows from bottom up as the user holds */}
                    {!shouldReduce ? (
                        <span
                            aria-hidden="true"
                            className={cn(
                                "pointer-events-none absolute inset-x-0 bottom-0 bg-sunny",
                                isBadge ? "opacity-60" : "opacity-80",
                            )}
                            style={{ height: `${progress * 100}%` }}
                        />
                    ) : null}
                    <span className="relative flex h-full w-full items-center justify-center">
                        {icon ?? (
                            <PawPrint
                                className={isBadge ? "size-5" : "size-8"}
                            />
                        )}
                    </span>
                </button>
                {pawBadge && !isBadge ? (
                    <span
                        aria-hidden="true"
                        className="absolute -top-2.5 -right-2.5 flex h-6 w-6 items-center justify-center rounded-pill border-calm border-ink bg-sunny"
                    >
                        <PawPrint className="size-3.5" />
                    </span>
                ) : null}
            </span>
            {holding ? (
                <span
                    role="status"
                    aria-live="polite"
                    className="whitespace-nowrap rounded-pill bg-ink px-3 py-1.5 text-label text-white"
                >
                    {shouldReduce
                        ? "Hold…"
                        : `${label} · ${secondsLeft.toFixed(1)} s`}
                </span>
            ) : null}
        </span>
    );
}
