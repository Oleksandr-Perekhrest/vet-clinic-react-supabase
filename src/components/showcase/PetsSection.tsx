// local dependencies
import { ModeProvider } from "@/components/ui/mode";
import { PetAvatar } from "@/components/pets/PetAvatar";
import {
    SPECIES,
    type Species,
    SPECIES_LABELS,
} from "@/components/pets/species";

const PET_NAMES: Record<Species, string> = {
    cat: "Biscuit",
    dog: "Luna",
    raccoon: "Pickles",
    fish: "Bubbles",
    snake: "Noodle",
};

export function PetsSection() {
    return (
        <section id="pets" aria-labelledby="pets-h2" className="scroll-mt-20">
            <h2 id="pets-h2" className="font-display text-heading text-ink">
                Pets
            </h2>

            <p className="mt-4 text-body text-ink-muted">Play mode · 160px</p>
            <ul className="mt-4 flex flex-wrap gap-8">
                {SPECIES.map((species) => (
                    <li
                        key={species}
                        className="flex flex-col items-center gap-2"
                    >
                        <PetAvatar
                            species={species}
                            size={160}
                            title={PET_NAMES[species]}
                        />
                        <p className="text-body-strong text-ink">
                            {PET_NAMES[species]}
                        </p>
                        <p className="text-caption text-ink-muted">
                            {SPECIES_LABELS[species]}
                        </p>
                    </li>
                ))}
            </ul>

            <p className="mt-10 text-body text-ink-muted">Play mode · 96px</p>
            <div className="mt-4 flex flex-wrap items-end gap-6">
                {SPECIES.map((species) => (
                    <PetAvatar key={species} species={species} size={96} />
                ))}
            </div>

            <p className="mt-10 text-body text-ink-muted">
                Work mode (ModeProvider) · 32 & 40px
            </p>
            <ModeProvider
                mode="work"
                className="mt-4 flex flex-wrap items-center gap-6"
            >
                {SPECIES.map((species) => (
                    <PetAvatar
                        key={`sm-${species}`}
                        species={species}
                        size={32}
                    />
                ))}
                {SPECIES.map((species) => (
                    <PetAvatar
                        key={`md-${species}`}
                        species={species}
                        size={40}
                    />
                ))}
            </ModeProvider>
        </section>
    );
}
