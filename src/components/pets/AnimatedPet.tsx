// outsource dependencies
import { motion, useReducedMotion, useAnimationControls } from "motion/react";
import {
    useRef,
    useMemo,
    type Ref,
    useEffect,
    useCallback,
    type SVGProps,
    type CSSProperties,
    type ComponentType,
    useImperativeHandle,
} from "react";

// local dependencies
import { Cat } from "./Cat";
import { Dog } from "./Dog";
import { Fish } from "./Fish";
import { Snake } from "./Snake";
import { Raccoon } from "./Raccoon";
import { spring } from "@/lib/motion";
import { PetAvatar } from "./PetAvatar";
import { useMode } from "@/components/ui/mode";
import { type Species, SPECIES_LABELS } from "./species";
import { AnimatedPartsContext, type AnimatedPartsMap } from "./animated-parts";

const SPECIES_COMPONENTS: Record<
    Species,
    ComponentType<SVGProps<SVGSVGElement>>
> = {
    cat: Cat,
    dog: Dog,
    raccoon: Raccoon,
    fish: Fish,
    snake: Snake,
};

const wrapperStyle: CSSProperties = {
    display: "inline-block",
    lineHeight: 0,
};

export type AnimatedPetHandle = {
    hop: () => void;
};

type AnimatedPetProps = {
    species: Species;
    size?: number;
    className?: string;
    title?: string;
    decorative?: boolean;
    reaction?: number;
    ref?: Ref<AnimatedPetHandle>;
};

export function AnimatedPet({
    species,
    size = 40,
    className,
    title,
    decorative = false,
    reaction = 0,
    ref,
}: AnimatedPetProps) {
    const mode = useMode();
    const shouldReduce = useReducedMotion();
    const petControls = useAnimationControls();
    const eyesControls = useAnimationControls();
    const earsControls = useAnimationControls();
    const prevReactionRef = useRef(reaction);

    const staticFallback = mode === "work" || shouldReduce === true;

    const hop = useCallback(() => {
        if (staticFallback) return;
        void (async () => {
            await petControls.start(
                { y: -14 },
                { duration: 0.14, ease: "easeOut" },
            );
            await petControls.start({ y: 0 }, spring);
        })();
    }, [petControls, staticFallback]);

    useImperativeHandle(ref, () => ({ hop }), [hop]);

    // blink loop — eyes scaleY 1 → 0.1 → 1 every 3–6 s
    useEffect(() => {
        if (staticFallback) return;
        let cancelled = false;
        let timeoutId: number | undefined;
        const scheduleNext = () => {
            const delay = 3000 + Math.random() * 3000;
            timeoutId = window.setTimeout(async () => {
                if (cancelled) return;
                await eyesControls.start(
                    { scaleY: [1, 0.1, 1] },
                    { duration: 0.2, times: [0, 0.4, 1] },
                );
                if (!cancelled) scheduleNext();
            }, delay);
        };
        scheduleNext();
        return () => {
            cancelled = true;
            if (timeoutId !== undefined) window.clearTimeout(timeoutId);
        };
    }, [eyesControls, staticFallback]);

    // reaction counter → hop (only when it actually changes — survives StrictMode double-mount)
    useEffect(() => {
        if (staticFallback) return;
        if (reaction !== prevReactionRef.current) {
            prevReactionRef.current = reaction;
            hop();
        }
    }, [reaction, hop, staticFallback]);

    const partsMap = useMemo<AnimatedPartsMap>(
        () => ({
            eyes: { animate: eyesControls },
            ears: { animate: earsControls },
        }),
        [eyesControls, earsControls],
    );

    if (staticFallback) {
        return (
            <PetAvatar
                species={species}
                size={size}
                className={className}
                title={title}
                decorative={decorative}
            />
        );
    }

    const SpeciesSvg = SPECIES_COMPONENTS[species];
    const accessibleTitle = title ?? SPECIES_LABELS[species];

    const handleHoverStart = () => {
        void earsControls.start(
            { rotate: [0, -8, 8, -8, 8, 0] },
            { duration: 0.5, ease: "easeInOut" },
        );
    };

    const svgA11yProps = decorative
        ? { "aria-hidden": true, focusable: false as const }
        : { role: "img", focusable: false as const };

    return (
        <AnimatedPartsContext.Provider value={partsMap}>
            <motion.span
                style={wrapperStyle}
                animate={petControls}
                onHoverStart={handleHoverStart}
            >
                <SpeciesSvg
                    width={size}
                    height={size}
                    className={className}
                    {...svgA11yProps}
                >
                    {!decorative && <title>{accessibleTitle}</title>}
                </SpeciesSvg>
            </motion.span>
        </AnimatedPartsContext.Provider>
    );
}
