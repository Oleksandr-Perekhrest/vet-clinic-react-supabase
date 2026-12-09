// outsource dependencies
import { useReducedMotion } from "motion/react";
import type { Variants, Transition } from "motion/react";

// ── Durations (seconds) ──
export const durations = {
    micro: 0.12,
    standard: 0.2,
    emphasis: 0.32,
} as const;

// ── Easings ──
export const easings = {
    out: "easeOut",
    in: "easeIn",
} as const;

// ── Spring presets ──
export const spring: Transition = {
    type: "spring",
    stiffness: 500,
    damping: 30,
};

export const bounce: Transition = {
    type: "spring",
    stiffness: 320,
    damping: 18,
    mass: 0.9,
};

// ── Variants ──
export const fadeIn: Variants = {
    initial: { opacity: 0 },
    animate: {
        opacity: 1,
        transition: { duration: durations.standard, ease: easings.out },
    },
    exit: {
        opacity: 0,
        transition: { duration: durations.micro, ease: easings.in },
    },
};

export const popIn: Variants = {
    initial: { opacity: 0, scale: 0.95 },
    animate: {
        opacity: 1,
        scale: 1,
        transition: { duration: durations.standard, ease: easings.out },
    },
    exit: {
        opacity: 0,
        scale: 0.95,
        transition: { duration: durations.micro, ease: easings.in },
    },
};

export const dropIn: Variants = {
    initial: { opacity: 0, y: -16 },
    animate: {
        opacity: 1,
        y: 0,
        transition: bounce,
    },
    exit: {
        opacity: 0,
        y: -8,
        transition: { duration: durations.micro, ease: easings.in },
    },
};

// ── Reduced-motion counterparts (opacity only, 0.12 s) ──
const reducedEnter: Transition = {
    duration: durations.micro,
    ease: easings.out,
};
const reducedExit: Transition = {
    duration: durations.micro,
    ease: easings.in,
};

export const fadeInReduced: Variants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: reducedEnter },
    exit: { opacity: 0, transition: reducedExit },
};

export const popInReduced: Variants = fadeInReduced;
export const dropInReduced: Variants = fadeInReduced;

// ── Preset picker hook ──
export type MotionPreset = {
    fadeIn: Variants;
    popIn: Variants;
    dropIn: Variants;
    reduced: boolean;
};

export function useMotionPreset(): MotionPreset {
    const shouldReduce = useReducedMotion();
    if (shouldReduce) {
        return {
            fadeIn: fadeInReduced,
            popIn: popInReduced,
            dropIn: dropInReduced,
            reduced: true,
        };
    }
    return { fadeIn, popIn, dropIn, reduced: false };
}
