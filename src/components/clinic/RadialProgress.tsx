// outsource dependencies
import type { ReactNode } from "react";

// local dependencies
import { cn } from "@/lib/utils";

type RadialProgressTone = "ink" | "sunny" | "coral";

type RadialProgressProps = {
    value: number;
    size?: number;
    thickness?: number;
    label: string;
    tone?: RadialProgressTone;
    children?: ReactNode;
    className?: string;
};

const TONE_STROKE: Record<RadialProgressTone, string> = {
    ink: "var(--color-ink)",
    sunny: "var(--color-sunny)",
    coral: "var(--color-coral)",
};

export function RadialProgress({
    value,
    size = 72,
    thickness = 4,
    label,
    tone = "ink",
    children,
    className,
}: RadialProgressProps) {
    const clamped = Math.max(0, Math.min(1, value));
    const stroke = TONE_STROKE[tone];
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
