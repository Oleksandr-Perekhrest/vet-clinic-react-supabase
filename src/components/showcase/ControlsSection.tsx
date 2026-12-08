// outsource dependencies
import { Plus, CalendarPlus } from "lucide-react";

// local dependencies
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const VARIANTS = [
    "primary",
    "secondary",
    "confirm",
    "danger",
    "ghost",
] as const;
type Variant = (typeof VARIANTS)[number];

const SIZES = ["sm", "md", "lg"] as const;
type Size = (typeof SIZES)[number];

const VARIANT_LABELS: Record<Variant, string> = {
    primary: "Primary",
    secondary: "Secondary",
    confirm: "Confirm",
    danger: "Danger",
    ghost: "Ghost",
};

const SIZE_LABELS: Record<Size, string> = {
    sm: "sm",
    md: "md",
    lg: "lg",
};

export function ControlsSection() {
    return (
        <section
            id="controls"
            aria-labelledby="controls-h2"
            className="scroll-mt-20"
        >
            <h2 id="controls-h2" className="font-display text-heading text-ink">
                Controls
            </h2>

            <div className="mt-10">
                <h3 className="font-display text-title text-ink">Buttons</h3>

                {/* Variants × sizes grid */}
                <div className="mt-6 space-y-4">
                    <div className="flex items-center gap-4">
                        <span className="w-28 shrink-0" />
                        {SIZES.map((s) => (
                            <span
                                key={s}
                                className="w-32 text-center uppercase text-label text-ink-muted"
                            >
                                {SIZE_LABELS[s]}
                            </span>
                        ))}
                    </div>
                    {VARIANTS.map((v) => (
                        <div key={v} className="flex items-center gap-4">
                            <span className="w-28 shrink-0 uppercase text-label text-ink-muted">
                                {VARIANT_LABELS[v]}
                            </span>
                            {SIZES.map((s) => (
                                <div
                                    key={s}
                                    className="flex w-32 justify-center"
                                >
                                    <Button variant={v} size={s}>
                                        {VARIANT_LABELS[v]}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Primary states */}
                <div className="mt-12">
                    <p className="mb-4 uppercase text-label text-ink-muted">
                        Primary states
                    </p>
                    <div className="flex flex-wrap items-center gap-4">
                        <Button variant="primary">Book a visit</Button>
                        <Button variant="primary" disabled>
                            Book a visit
                        </Button>
                        <Button variant="primary" loading>
                            <CalendarPlus />
                            Book a visit
                        </Button>
                        <Button variant="primary" loading>
                            Book a visit
                        </Button>
                        <Button variant="primary">
                            <CalendarPlus />
                            Book a visit
                        </Button>
                        <Button
                            variant="primary"
                            size="icon"
                            aria-label="Add pet"
                        >
                            <Plus />
                        </Button>
                        <Button variant="secondary" asChild>
                            <a href="#">Open docs</a>
                        </Button>
                        <Button variant="secondary" asChild loading>
                            <a href="#">Open docs</a>
                        </Button>
                    </div>
                    <p className="mt-4 text-caption text-ink-muted">
                        Tab through to see focus rings, press to see the toy
                        shadow
                    </p>
                </div>
            </div>

            {/* Badge variants */}
            <div className="mt-14">
                <h3 className="font-display text-title text-ink">Badges</h3>
                <div className="mt-6 flex flex-wrap gap-3">
                    <Badge variant="neutral">Waiting</Badge>
                    <Badge variant="info">In progress</Badge>
                    <Badge variant="success">Completed</Badge>
                    <Badge variant="attention">Your turn</Badge>
                    <Badge variant="danger">Cancelled</Badge>
                </div>
            </div>
        </section>
    );
}
