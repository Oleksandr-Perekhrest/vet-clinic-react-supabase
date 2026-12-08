// outsource dependencies
import type { SVGProps, CSSProperties } from "react";

const partStyle: CSSProperties = {
    transformBox: "fill-box",
    transformOrigin: "center",
};

export function Fish({ children, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 120 120" {...props}>
            {children}
            <g data-part="background">
                <circle
                    cx="60"
                    cy="60"
                    r="56"
                    fill="var(--color-sky)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </g>
            <g data-part="fins" style={partStyle}>
                <path
                    d="M84 60 L106 40 L106 80 Z"
                    fill="var(--color-sunny)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                />
                <path
                    d="M44 40 Q56 22 70 40 Z"
                    fill="var(--color-sunny)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                />
            </g>
            <g data-part="body" style={partStyle}>
                <ellipse
                    cx="54"
                    cy="62"
                    rx="34"
                    ry="25"
                    fill="var(--color-coral)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
                <path
                    d="M64 41 Q72 62 64 83"
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                    strokeLinecap="round"
                />
            </g>
            <g data-part="eyes" style={partStyle}>
                <circle
                    cx="38"
                    cy="57"
                    r="8"
                    fill="var(--color-white)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
                <circle cx="38" cy="57" r="3.5" fill="var(--color-ink)" />
            </g>
            <g data-part="mouth" style={partStyle}>
                <path
                    d="M26 70 Q30 74 34 70"
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                />
            </g>
            <g data-part="extras" style={partStyle}>
                <circle
                    cx="96"
                    cy="28"
                    r="4"
                    fill="var(--color-white)"
                    stroke="var(--color-ink)"
                    strokeWidth="2"
                />
                <circle
                    cx="88"
                    cy="18"
                    r="2.5"
                    fill="var(--color-white)"
                    stroke="var(--color-ink)"
                    strokeWidth="2"
                />
            </g>
        </svg>
    );
}
