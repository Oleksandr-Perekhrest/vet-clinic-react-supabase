// outsource dependencies
import { useId } from "react";
import type { SVGProps, CSSProperties } from "react";

// local dependencies
import { Part } from "./Part";

const partStyle: CSSProperties = {
    transformBox: "fill-box",
    transformOrigin: "center",
};

const COIL_PATH =
    "M24 92 C40 106 86 106 96 88 C104 72 84 64 66 72 C52 78 44 70 52 58";

export function Snake({ children, ...props }: SVGProps<SVGSVGElement>) {
    const clipId = useId();
    return (
        <svg viewBox="0 0 120 120" {...props}>
            {children}
            <defs>
                <clipPath id={clipId}>
                    <circle cx="60" cy="60" r="56" />
                </clipPath>
            </defs>
            <Part part="background">
                <circle
                    cx="60"
                    cy="60"
                    r="56"
                    fill="var(--color-coral)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </Part>
            <Part part="body" style={partStyle} clipPath={`url(#${clipId})`}>
                <path
                    d={COIL_PATH}
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth="22"
                    strokeLinecap="round"
                />
                <path
                    d={COIL_PATH}
                    fill="none"
                    stroke="var(--color-mint)"
                    strokeWidth="16"
                    strokeLinecap="round"
                />
            </Part>
            <circle
                cx="60"
                cy="60"
                r="56"
                fill="none"
                stroke="var(--color-ink)"
                strokeWidth="3"
            />
            <Part part="extras" style={partStyle}>
                <path
                    d="M62 60 L62 68 M62 68 L57 73 M62 68 L67 73"
                    fill="none"
                    stroke="var(--color-sunny)"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </Part>
            <Part part="head" style={partStyle}>
                <ellipse
                    cx="62"
                    cy="44"
                    rx="21"
                    ry="17"
                    fill="var(--color-mint)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </Part>
            <Part part="eyes" style={partStyle}>
                <circle cx="54" cy="40" r="4.5" fill="var(--color-ink)" />
                <circle cx="70" cy="40" r="4.5" fill="var(--color-ink)" />
            </Part>
            <Part part="mouth" style={partStyle}>
                <path
                    d="M56 51 Q62 55 68 51"
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                />
            </Part>
        </svg>
    );
}
