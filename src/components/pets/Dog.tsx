// outsource dependencies
import type { SVGProps, CSSProperties } from "react";

// local dependencies
import { Part } from "./Part";

const partStyle: CSSProperties = {
    transformBox: "fill-box",
    transformOrigin: "center",
};

const earsStyle: CSSProperties = {
    transformBox: "fill-box",
    transformOrigin: "bottom",
};

export function Dog({ children, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 120 120" {...props}>
            {children}
            <Part part="background">
                <circle
                    cx="60"
                    cy="60"
                    r="56"
                    fill="var(--color-mint)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </Part>
            <Part part="head" style={partStyle}>
                <ellipse
                    cx="60"
                    cy="62"
                    rx="33"
                    ry="30"
                    fill="var(--color-pet-tan)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </Part>
            <Part part="ears" style={earsStyle}>
                <ellipse
                    cx="28"
                    cy="60"
                    rx="11"
                    ry="22"
                    transform="rotate(18 28 60)"
                    fill="var(--color-pet-brown)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
                <ellipse
                    cx="92"
                    cy="60"
                    rx="11"
                    ry="22"
                    transform="rotate(-18 92 60)"
                    fill="var(--color-pet-brown)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </Part>
            <Part part="mouth" style={partStyle}>
                <ellipse
                    cx="60"
                    cy="78"
                    rx="17"
                    ry="12"
                    fill="var(--color-pet-cream)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
                <path
                    d="M56 88 Q60 98 64 88 Z"
                    fill="var(--color-coral)"
                    stroke="var(--color-ink)"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                />
            </Part>
            <Part part="nose" style={partStyle}>
                <ellipse
                    cx="60"
                    cy="73"
                    rx="6"
                    ry="4.5"
                    fill="var(--color-ink)"
                />
            </Part>
            <Part part="eyes" style={partStyle}>
                <circle cx="47" cy="58" r="5" fill="var(--color-ink)" />
                <circle cx="73" cy="58" r="5" fill="var(--color-ink)" />
            </Part>
        </svg>
    );
}
