export const SPECIES = ["cat", "dog", "raccoon", "fish", "snake"] as const;

export type Species = (typeof SPECIES)[number];

export const SPECIES_LABELS: Record<Species, string> = {
    cat: "Cat",
    dog: "Dog",
    raccoon: "Raccoon",
    fish: "Fish",
    snake: "Snake",
};
