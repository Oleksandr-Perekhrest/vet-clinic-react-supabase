// outsource dependencies
import { createContext } from "react";
import type { MotionProps } from "motion/react";

export type AnimatedPartsMap = Record<string, MotionProps>;

export const AnimatedPartsContext = createContext<AnimatedPartsMap | null>(
    null,
);
