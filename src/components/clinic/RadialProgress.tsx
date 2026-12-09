// outsource dependencies
import type { ReactNode } from "react";

// local dependencies
import { cn } from "@/lib/utils";

type RadialProgressProps = {
    value: number;
    size?: number;
    thickness?: number;
    label: string;
    tone?: "auto" | "ink" | "sunny" | "coral";
    children?: ReactNode;
    className?: string;
};

function pickTone(value: number): "ink" | "sunny" | "coral" {
    if (value < 0.2) return "coral";
    if (value < 0.5) return "sunny";
    return "ink";
}

const TONE_STROKE: Record<"ink" | "sunny" | "coral", string> = {
    ink: "var(--color-ink)",
    sunny: "var(--color-sunny)",
    coral: "var(--color-coral)",
};

export function RadialProgress({
    value,
    size = 72,
    thickness = 4,
    label,
    tone = "auto",
    children,
    className,
}: RadialProgressProps) {
    const clamped = Math.max(0, Math.min(1, value));
    const resolvedTone = tone === "auto" ? pickTone(clamped) : tone;
    const stroke = TONE_STROKE[resolvedTone];
    const center = size / 2;
    const radius = center - thickness;
    const circumference = 2 * Math.PI * radius;
    const dash = circumference * clamped;

    return (
        <div
            role="progressbar"
            aria-label={label}
            aria-valuenow={Math.round(clamped * 100)}
            aria-valuemin={0}
            aria-valuemax={100}
            className={cn("relative inline-flex", className)}
            style={{ width: size, height: size }}
        >
            <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                aria-hidden="true"
                className="block"
            >
                <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="var(--color-line-hairline)"
                    strokeWidth={thickness}
                />
                <circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={thickness}
                    strokeLinecap="round"
                    strokeDasharray={`${dash} ${circumference - dash}`}
                    transform={`rotate(-90 ${center} ${center})`}
                    style={{ transition: "stroke 200ms ease-out" }}
                />
            </svg>
            {children ? (
                <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center"
                >
                    {children}
                </span>
            ) : null}
        </div>
    );
}
