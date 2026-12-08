// outsource dependencies
import type { SVGProps, CSSProperties } from "react";

const partStyle: CSSProperties = {
    transformBox: "fill-box",
    transformOrigin: "center",
};

const COIL_PATH =
    "M24 92 C40 106 86 106 96 88 C104 72 84 64 66 72 C52 78 44 70 52 58";

export function Snake({ children, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 120 120" {...props}>
            {children}
            <g data-part="background">
                <circle
                    cx="60"
                    cy="60"
                    r="56"
                    fill="var(--color-coral)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </g>
            <g data-part="body" style={partStyle}>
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
            </g>
            <g data-part="extras" style={partStyle}>
                <path
                    d="M62 60 L62 68 M62 68 L57 73 M62 68 L67 73"
                    fill="none"
                    stroke="var(--color-sunny)"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </g>
            <g data-part="head" style={partStyle}>
                <ellipse
                    cx="62"
                    cy="44"
                    rx="21"
                    ry="17"
                    fill="var(--color-mint)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </g>
            <g data-part="eyes" style={partStyle}>
                <circle cx="54" cy="40" r="4.5" fill="var(--color-ink)" />
                <circle cx="70" cy="40" r="4.5" fill="var(--color-ink)" />
            </g>
            <g data-part="mouth" style={partStyle}>
                <path
                    d="M56 51 Q62 55 68 51"
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                />
            </g>
        </svg>
    );
}
