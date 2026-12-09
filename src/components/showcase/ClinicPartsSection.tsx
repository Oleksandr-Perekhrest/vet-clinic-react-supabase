// outsource dependencies
import { toast } from "sonner";
import type { ReactNode } from "react";
import { Home, BarChart3, Stethoscope, ClipboardList } from "lucide-react";

// local dependencies
import { cn } from "@/lib/utils";
import { Door } from "@/components/clinic/Door";
import { ModeProvider } from "@/components/ui/mode";
import { Ticket } from "@/components/clinic/Ticket";
import { PetAvatar } from "@/components/pets/PetAvatar";
import { HoldToConfirm } from "@/components/clinic/HoldToConfirm";
import { SPECIES, type Species } from "@/components/pets/species";
import { RadialProgress } from "@/components/clinic/RadialProgress";

function Caption({ children }: { children: ReactNode }) {
    return (
        <p className="mt-6 mb-3 uppercase text-label text-ink-muted">
            {children}
        </p>
    );
}

const DOCTOR_DOORS: Array<{
    color: "coral" | "mint" | "sky" | "sunny";
    label: string;
    species: Species;
}> = [
    { color: "coral", label: "Dr. Snake", species: "snake" },
    { color: "sky", label: "Dr. Fish", species: "fish" },
    { color: "sunny", label: "Dr. Raccoon", species: "raccoon" },
    { color: "mint", label: "Dr. Dog", species: "dog" },
    { color: "sky", label: "Dr. Cat", species: "cat" },
];

export function ClinicPartsSection() {
    return (
        <section
            id="clinic"
            aria-labelledby="clinic-h2"
            className="scroll-mt-20"
        >
            <h2 id="clinic-h2" className="font-display text-heading text-ink">
                Clinic parts
            </h2>
            <p className="mt-2 text-body text-ink-muted">
                Domain pieces from the stage 0b mockups: ring, hold handle,
                ticket, door.
            </p>

            {/* ── RadialProgress ───────────────────────────────── */}
            <div className="mt-10">
                <h3 className="font-display text-title text-ink">
                    Radial progress
                </h3>
                <Caption>
                    Play · ring around a lobby pet, tone shifts as time runs out
                </Caption>
                <ul className="flex flex-wrap items-end gap-8">
                    {[0.85, 0.6, 0.35, 0.1].map((v, idx) => (
                        <li
                            key={v}
                            className="flex flex-col items-center gap-2"
                        >
                            <RadialProgress
                                value={v}
                                size={96}
                                thickness={6}
                                label={`Time left ${Math.round(v * 100)}%`}
                            >
                                <PetAvatar
                                    species={SPECIES[idx % SPECIES.length]}
                                    size={64}
                                    decorative
                                />
                            </RadialProgress>
                            <span className="text-caption text-ink-muted">
                                value={v}
                            </span>
                        </li>
                    ))}
                </ul>
                <Caption>Work · nurse screen, 72px ring</Caption>
                <ModeProvider mode="work">
                    <ul className="flex flex-wrap items-end gap-8">
                        {[0.9, 0.5, 0.2].map((v, idx) => (
                            <li
                                key={v}
                                className="flex flex-col items-center gap-2"
                            >
                                <RadialProgress
                                    value={v}
                                    size={72}
                                    thickness={4}
                                    label={`Time left ${Math.round(v * 100)}%`}
                                >
                                    <PetAvatar
                                        species={
                                            SPECIES[(idx + 1) % SPECIES.length]
                                        }
                                        size={44}
                                        decorative
                                    />
                                </RadialProgress>
                                <span className="text-caption text-ink-muted">
                                    value={v}
                                </span>
                            </li>
                        ))}
                    </ul>
                </ModeProvider>
            </div>

            {/* ── HoldToConfirm ────────────────────────────────── */}
            <div className="mt-14">
                <h3 className="font-display text-title text-ink">
                    Hold to confirm
                </h3>
                <p className="mt-2 text-body text-ink-muted">
                    Press and hold for 1.5 seconds (pointer, or Space / Enter
                    key). Reduced motion keeps the chip but skips the fill.
                </p>
                <Caption>
                    Play · doctor's stethoscope tray and paw badge
                </Caption>
                <div className="flex flex-wrap items-start gap-10">
                    <HoldToConfirm
                        variant="tool"
                        label="Hold to examine Luna"
                        icon={<Stethoscope className="size-8" />}
                        onConfirm={() => toast.success("Examining Luna")}
                    />
                    <HoldToConfirm
                        variant="badge"
                        label="Hold to give ticket D-11"
                        pawBadge={false}
                        onConfirm={() =>
                            toast.success("Handed ticket D-11 to Dr. Dog")
                        }
                    />
                    <HoldToConfirm
                        variant="tool"
                        label="Disabled"
                        icon={<Stethoscope className="size-8" />}
                        disabled
                        onConfirm={() => {}}
                    />
                </div>
                <Caption>Work · nurse drag handle</Caption>
                <ModeProvider mode="work">
                    <div className="flex flex-wrap items-start gap-10">
                        <HoldToConfirm
                            variant="badge"
                            label="Hold to give ticket C-14"
                            pawBadge={false}
                            onConfirm={() =>
                                toast.success("Handed ticket C-14 to Dr. Cat")
                            }
                        />
                        <HoldToConfirm
                            variant="tool"
                            label="Hold to call next pet"
                            icon={<ClipboardList className="size-8" />}
                            onConfirm={() => toast.success("Called next pet")}
                        />
                    </div>
                </ModeProvider>
            </div>

            {/* ── Ticket ───────────────────────────────────────── */}
            <div className="mt-14">
                <h3 className="font-display text-title text-ink">Ticket</h3>
                <Caption>Play · owner footer ticket with subtitle</Caption>
                <div className="flex flex-col gap-4">
                    <Ticket
                        species="cat"
                        number={14}
                        subtitle="Lobby · ~40 s"
                    />
                    <Ticket
                        species="dog"
                        number={8}
                        subtitle="With Dr. Dog · 4 s left"
                    />
                    <Ticket
                        species="snake"
                        number={3}
                        subtitle="Waiting · 2 before"
                    />
                </div>
                <Caption>
                    Play · compact variant used alongside text on the lobby
                    board
                </Caption>
                <div className="flex flex-wrap gap-2">
                    {SPECIES.map((s, idx) => (
                        <Ticket
                            key={s}
                            species={s}
                            number={idx + 3}
                            variant="compact"
                        />
                    ))}
                </div>
                <Caption>Work · ticket board rows</Caption>
                <ModeProvider mode="work">
                    <div className="max-w-md rounded-md border-calm border-line-calm bg-ink p-4">
                        <div className="grid grid-cols-[1.2fr_0.8fr_1.4fr] gap-2 border-b border-ink-muted pb-1 uppercase text-label text-pet-grey">
                            <span>Door</span>
                            <span>Now</span>
                            <span>Next</span>
                        </div>
                        {[
                            {
                                door: "Dr. Cat",
                                now: "cat" as const,
                                nowNum: 12,
                                nextNum: 13,
                            },
                            {
                                door: "Dr. Dog",
                                now: "dog" as const,
                                nowNum: 8,
                                nextNum: 9,
                            },
                            {
                                door: "Dr. Raccoon",
                                now: "raccoon" as const,
                                nowNum: 5,
                                nextNum: 6,
                            },
                        ].map((row) => (
                            <div
                                key={row.door}
                                className="grid grid-cols-[1.2fr_0.8fr_1.4fr] gap-2 border-t border-ink-muted py-1 font-display text-body text-white"
                            >
                                <span>{row.door}</span>
                                <Ticket
                                    species={row.now}
                                    number={row.nowNum}
                                    variant="compact"
                                />
                                <Ticket
                                    species={row.now}
                                    number={row.nextNum}
                                    variant="compact"
                                />
                            </div>
                        ))}
                    </div>
                </ModeProvider>
            </div>

            {/* ── Door ─────────────────────────────────────────── */}
            <div className="mt-14">
                <h3 className="font-display text-title text-ink">Door</h3>
                <Caption>Play · landing arches, one per role</Caption>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        {
                            color: "coral" as const,
                            label: "Pet owner",
                            desc: "Add pets, book a visit and join the live queue.",
                            icon: <Home className="size-14" strokeWidth={2} />,
                        },
                        {
                            color: "mint" as const,
                            label: "Nurse",
                            desc: "Run the live queue and fit pets into free slots.",
                            icon: (
                                <ClipboardList
                                    className="size-14"
                                    strokeWidth={2}
                                />
                            ),
                        },
                        {
                            color: "sky" as const,
                            label: "Doctor",
                            desc: "See today's visits and write conclusions.",
                            icon: (
                                <Stethoscope
                                    className="size-14"
                                    strokeWidth={2}
                                />
                            ),
                        },
                        {
                            color: "sunny" as const,
                            label: "Manager",
                            desc: "Watch the clinic, hire doctors, set specialities.",
                            icon: (
                                <BarChart3
                                    className="size-14"
                                    strokeWidth={2}
                                />
                            ),
                        },
                    ].map((d) => (
                        <Door key={d.label} color={d.color} size="lg">
                            <span className="flex size-32 items-center justify-center rounded-pill border-bold border-ink bg-white text-ink">
                                {d.icon}
                            </span>
                            <h4 className="font-display text-[28px] leading-8 text-ink">
                                {d.label}
                            </h4>
                            <p className="text-body-strong text-ink">
                                {d.desc}
                            </p>
                        </Door>
                    ))}
                </div>

                <Caption>
                    Work · five clinic doors from the nurse queue map
                </Caption>
                <ModeProvider mode="work">
                    <ul className="flex flex-wrap items-start gap-6">
                        {DOCTOR_DOORS.map((d, idx) => {
                            const state =
                                idx === 0
                                    ? "open"
                                    : idx === 1
                                      ? "highlighted"
                                      : "closed";
                            return (
                                <li
                                    key={d.label}
                                    className="flex flex-col items-center gap-1"
                                >
                                    <Door
                                        color={d.color}
                                        size="sm"
                                        state={state}
                                        doorknob={false}
                                    >
                                        {state === "closed" ? (
                                            <span
                                                aria-hidden="true"
                                                className="opacity-80 grayscale"
                                            >
                                                <PetAvatar
                                                    species={d.species}
                                                    size={36}
                                                    decorative
                                                />
                                            </span>
                                        ) : (
                                            <PetAvatar
                                                species={d.species}
                                                size={36}
                                                decorative
                                            />
                                        )}
                                    </Door>
                                    <span className="text-body-strong text-ink">
                                        {d.label}
                                    </span>
                                    <span
                                        className={cn(
                                            "rounded-pill text-caption",
                                            state === "open"
                                                ? "bg-mint-tint px-2 py-0.5 text-mint-deep"
                                                : "text-ink-muted",
                                        )}
                                    >
                                        {state === "open"
                                            ? "In visit"
                                            : state === "highlighted"
                                              ? "Drop here"
                                              : "Waiting"}
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </ModeProvider>
            </div>
        </section>
    );
}
