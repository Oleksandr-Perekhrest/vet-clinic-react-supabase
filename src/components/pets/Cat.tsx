// outsource dependencies
import type { SVGProps, CSSProperties } from "react";

const partStyle: CSSProperties = {
    transformBox: "fill-box",
    transformOrigin: "center",
};

const earsStyle: CSSProperties = {
    transformBox: "fill-box",
    transformOrigin: "bottom",
};

export function Cat({ children, ...props }: SVGProps<SVGSVGElement>) {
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
            <g data-part="ears" style={earsStyle}>
                <path
                    d="M30 52 L34 22 L52 38 Z"
                    fill="var(--color-sunny)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                />
                <path
                    d="M90 52 L86 22 L68 38 Z"
                    fill="var(--color-sunny)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                    strokeLinejoin="round"
                />
            </g>
            <g data-part="head" style={partStyle}>
                <ellipse
                    cx="60"
                    cy="68"
                    rx="34"
                    ry="29"
                    fill="var(--color-sunny)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </g>
            <g data-part="eyes" style={partStyle}>
                <circle cx="47" cy="63" r="5" fill="var(--color-ink)" />
                <circle cx="73" cy="63" r="5" fill="var(--color-ink)" />
            </g>
            <g data-part="mouth" style={partStyle}>
                <path d="M55 75 L65 75 L60 81 Z" fill="var(--color-coral)" />
            </g>
            <g data-part="extras" style={partStyle}>
                <path
                    d="M22 70 L38 72 M22 80 L38 77 M98 70 L82 72 M98 80 L82 77"
                    stroke="var(--color-ink)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                />
            </g>
        </svg>
    );
}
