// outsource dependencies
import { useRef, useState, useEffect } from "react";

// local dependencies
import { cn } from "@/lib/utils";

const ANNOUNCE_INTERVAL_MS = 500;

type HoldChipProps = {
    id?: string;
    label: string;
    remainingMs: number;
    className?: string;
};

function formatSeconds(ms: number): string {
    return `${Math.max(0, ms / 1000).toFixed(1)} s`;
}

export function HoldChip({ id, label, remainingMs, className }: HoldChipProps) {
    const [throttledMs, setThrottledMs] = useState(remainingMs);
    const lastUpdateRef = useRef(0);

    useEffect(() => {
        const now = performance.now();
        const elapsed = now - lastUpdateRef.current;
        if (elapsed >= ANNOUNCE_INTERVAL_MS) {
            lastUpdateRef.current = now;
            setThrottledMs(remainingMs);
            return;
        }
        const timeout = setTimeout(() => {
            lastUpdateRef.current = performance.now();
            setThrottledMs(remainingMs);
        }, ANNOUNCE_INTERVAL_MS - elapsed);
        return () => clearTimeout(timeout);
    }, [remainingMs]);

    return (
        <span
            id={id}
            role="status"
            aria-live="polite"
            className={cn(
                "inline-flex items-center gap-1 rounded-pill bg-ink px-3 py-1.5 text-label whitespace-nowrap text-white",
                className,
            )}
        >
            {label} {formatSeconds(throttledMs)}
        </span>
    );
}
