// outsource dependencies
import { use } from "react";
import { motion } from "motion/react";
import type { ReactNode, CSSProperties } from "react";

// local dependencies
import { AnimatedPartsContext } from "./animated-parts";

type PartProps = {
    part: string;
    style?: CSSProperties;
    clipPath?: string;
    children: ReactNode;
};

export function Part({ part, style, clipPath, children }: PartProps) {
    const map = use(AnimatedPartsContext);
    const anim = map?.[part];
    if (anim) {
        return (
            <motion.g
                data-part={part}
                style={style}
                clipPath={clipPath}
                {...anim}
            >
                {children}
            </motion.g>
        );
    }
    return (
        <g data-part={part} style={style} clipPath={clipPath}>
            {children}
        </g>
    );
}
