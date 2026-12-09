// local dependencies
import { cn } from "@/lib/utils";
import type { Species } from "@/components/pets/species";

const SPECIES_LETTER: Record<Species, string> = {
    cat: "C",
    dog: "D",
    raccoon: "R",
    fish: "F",
    snake: "S",
};

type TicketProps = {
    species: Species;
    number: number;
    subtitle?: string;
    variant?: "full" | "compact";
    className?: string;
};

function ticketCode(species: Species, number: number): string {
    return `${SPECIES_LETTER[species]}-${number}`;
}

export function Ticket({
    species,
    number,
    subtitle,
    variant = "full",
    className,
}: TicketProps) {
    const code = ticketCode(species, number);

    if (variant === "compact") {
        return (
            <span
                className={cn(
                    "inline-flex items-center rounded-sm border border-ink bg-sunny px-1.5 py-0.5 font-display text-caption text-ink",
                    "work:border-0 work:py-0 work:text-[13px]",
                    className,
                )}
            >
                {code}
            </span>
        );
    }

    return (
        <span className={cn("inline-flex items-center gap-3", className)}>
            <span
                aria-label={`Ticket ${code}`}
                className={cn(
                    "inline-flex items-center justify-center rounded-sm border-bold border-dashed border-ink bg-sunny px-4 py-2.5",
                    "font-display text-[26px] leading-none font-bold text-ink",
                    "work:border-calm work:border-solid work:px-2.5 work:py-1 work:text-title",
                )}
            >
                {code}
            </span>
            {subtitle ? (
                <span className="text-body text-ink-muted work:text-caption">
                    {subtitle}
                </span>
            ) : null}
        </span>
    );
}
