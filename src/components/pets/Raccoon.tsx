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

export function Raccoon({ children, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 120 120" {...props}>
            {children}
            <Part part="background">
                <circle
                    cx="60"
                    cy="60"
                    r="56"
                    fill="var(--color-sunny)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </Part>
            <Part part="ears" style={earsStyle}>
                <circle
                    cx="34"
                    cy="36"
                    r="11"
                    fill="var(--color-pet-grey)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
                <circle
                    cx="86"
                    cy="36"
                    r="11"
                    fill="var(--color-pet-grey)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
            </Part>
            <Part part="head" style={partStyle}>
                <ellipse
                    cx="60"
                    cy="64"
                    rx="36"
                    ry="30"
                    fill="var(--color-pet-grey)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
                <path
                    d="M26 62 Q44 46 60 58 Q76 46 94 62 Q76 72 60 64 Q44 72 26 62 Z"
                    fill="var(--color-ink)"
                />
            </Part>
            <Part part="eyes" style={partStyle}>
                <circle cx="46" cy="60" r="4.5" fill="var(--color-white)" />
                <circle cx="74" cy="60" r="4.5" fill="var(--color-white)" />
            </Part>
            <Part part="mouth" style={partStyle}>
                <ellipse
                    cx="60"
                    cy="80"
                    rx="14"
                    ry="10"
                    fill="var(--color-white)"
                    stroke="var(--color-ink)"
                    strokeWidth="3"
                />
                <circle cx="60" cy="76" r="4" fill="var(--color-ink)" />
            </Part>
        </svg>
    );
}
