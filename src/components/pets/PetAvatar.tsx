// outsource dependencies
import type { SVGProps, ComponentType } from "react";

// local dependencies
import { Cat } from "./Cat";
import { Dog } from "./Dog";
import { Fish } from "./Fish";
import { Snake } from "./Snake";
import { Raccoon } from "./Raccoon";
import { type Species, SPECIES_LABELS } from "./species";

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

type PetAvatarProps = {
    species: Species;
    size?: number;
    className?: string;
    title?: string;
    decorative?: boolean;
};

export function PetAvatar({
    species,
    size = 40,
    className,
    title,
    decorative = false,
}: PetAvatarProps) {
    const SpeciesSvg = SPECIES_COMPONENTS[species];

    if (decorative) {
        return (
            <SpeciesSvg
                width={size}
                height={size}
                className={className}
                aria-hidden="true"
                focusable="false"
            />
        );
    }

    const accessibleTitle = title ?? SPECIES_LABELS[species];
    return (
        <SpeciesSvg
            width={size}
            height={size}
            className={className}
            role="img"
            focusable="false"
        >
            <title>{accessibleTitle}</title>
        </SpeciesSvg>
    );
}
