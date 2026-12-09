// outsource dependencies
import type { PointerEvent, KeyboardEvent } from "react";
import { useRef, useState, useEffect, useCallback } from "react";

type UseHoldToConfirmOptions = {
    onConfirm: () => void;
    duration?: number;
    disabled?: boolean;
};

type HoldHandlers = {
    onPointerDown: (event: PointerEvent<HTMLElement>) => void;
    onPointerUp: (event: PointerEvent<HTMLElement>) => void;
    onPointerCancel: (event: PointerEvent<HTMLElement>) => void;
    onPointerLeave: (event: PointerEvent<HTMLElement>) => void;
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
    onKeyUp: (event: KeyboardEvent<HTMLElement>) => void;
    onBlur: () => void;
};

export type UseHoldToConfirmResult = {
    progress: number;
    holding: boolean;
    handlers: HoldHandlers;
};

export function useHoldToConfirm({
    onConfirm,
    duration = 1500,
    disabled,
}: UseHoldToConfirmOptions): UseHoldToConfirmResult {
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
            const next = Math.min(1, elapsed / duration);
            setProgress(next);
            if (next >= 1) {
                stop();
                onConfirm();
                return;
            }
            rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
    }, [disabled, duration, onConfirm, stop]);

    const handlers: HoldHandlers = {
        onPointerDown: (event) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            start();
        },
        onPointerUp: (event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId);
            }
            stop();
        },
        onPointerCancel: (event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId);
            }
            stop();
        },
        onPointerLeave: (event) => {
            if (!holding) return;
            if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                event.currentTarget.releasePointerCapture(event.pointerId);
            }
            stop();
        },
        onKeyDown: (event) => {
            if (event.key !== " " && event.key !== "Enter") return;
            event.preventDefault();
            if (keyDownRef.current) return;
            keyDownRef.current = true;
            start();
        },
        onKeyUp: (event) => {
            if (event.key !== " " && event.key !== "Enter") return;
            event.preventDefault();
            keyDownRef.current = false;
            stop();
        },
        onBlur: () => {
            keyDownRef.current = false;
            stop();
        },
    };

    return { progress, holding, handlers };
}
