// outsource dependencies
import { AnimatePresence } from "motion/react";
import { Plus, Minus, Shuffle } from "lucide-react";
import { useRef, useState, useCallback } from "react";

// local dependencies
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ModeProvider } from "@/components/ui/mode";
import { Appear } from "@/components/motion/Appear";
import { AnimatedPet } from "@/components/pets/AnimatedPet";
import { AnimatedList } from "@/components/motion/AnimatedList";
import {
    SPECIES,
    type Species,
    SPECIES_LABELS,
} from "@/components/pets/species";
import {
    Card,
    CardTitle,
    CardHeader,
    CardContent,
    CardDescription,
} from "@/components/ui/card";

type QueueItem = {
    id: string;
    name: string;
    species: Species;
};

const SEED_QUEUE: QueueItem[] = [
    { id: "q-1", name: "Biscuit", species: "cat" },
    { id: "q-2", name: "Luna", species: "dog" },
    { id: "q-3", name: "Pickles", species: "raccoon" },
    { id: "q-4", name: "Bubbles", species: "fish" },
    { id: "q-5", name: "Noodle", species: "snake" },
];

const RANDOM_NAMES = [
    "Mittens",
    "Rex",
    "Bandit",
    "Finn",
    "Slinky",
    "Tango",
    "Pepper",
    "Muffin",
    "Chip",
    "Mochi",
    "Olive",
    "Waffle",
    "Juno",
    "Hazel",
    "Pumpkin",
];

function pickRandom<T>(items: readonly T[]): T {
    return items[Math.floor(Math.random() * items.length)];
}

function shuffleArray<T>(items: T[]): T[] {
    const next = items.slice();
    for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
    }
    return next;
}

function QueueDemo() {
    const [queue, setQueue] = useState<QueueItem[]>(SEED_QUEUE);
    const nextIdRef = useRef(SEED_QUEUE.length + 1);

    const shuffle = useCallback(() => setQueue((q) => shuffleArray(q)), []);

    const removeFirst = useCallback(
        () => setQueue((q) => (q.length > 0 ? q.slice(1) : q)),
        [],
    );

    const addRandom = useCallback(() => {
        setQueue((q) => {
            const id = `q-${nextIdRef.current++}`;
            const species = pickRandom(SPECIES);
            const name = pickRandom(RANDOM_NAMES);
            return [...q, { id, name, species }];
        });
    }, []);

    return (
        <div>
            <div className="mb-4 flex flex-wrap items-center gap-3">
                <Button variant="secondary" size="sm" onClick={shuffle}>
                    <Shuffle />
                    Shuffle
                </Button>
                <Button variant="confirm" size="sm" onClick={addRandom}>
                    <Plus />
                    Add pet
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={removeFirst}
                    disabled={queue.length === 0}
                >
                    <Minus />
                    Remove first
                </Button>
            </div>
            <AnimatedList
                items={queue}
                getKey={(item) => item.id}
                className="flex flex-col gap-2"
                itemClassName="flex items-center gap-3 rounded-md border-bold border-ink bg-surface px-4 py-2 shadow-toy-sm work:shadow-calm work:border-calm work:border-line-calm"
                renderItem={(item, index) => (
                    <>
                        <Badge variant="info">#{index + 1}</Badge>
                        <AnimatedPet
                            species={item.species}
                            size={40}
                            decorative
                        />
                        <div className="flex-1">
                            <div className="text-body-strong text-ink">
                                {item.name}
                            </div>
                            <div className="text-caption text-ink-muted">
                                {SPECIES_LABELS[item.species]}
                            </div>
                        </div>
                    </>
                )}
            />
        </div>
    );
}

function AppearReplay() {
    const [key, setKey] = useState(0);
    return (
        <div>
            <div className="mb-4 flex items-center gap-3">
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setKey((k) => k + 1)}
                >
                    Replay
                </Button>
            </div>
            <AnimatePresence mode="wait">
                <Appear key={key}>
                    <Card>
                        <CardHeader>
                            <CardTitle>Next patient</CardTitle>
                            <CardDescription>
                                Biscuit · Cat · Dr. Moss
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-body text-ink-muted">
                                Tap Replay to re-run the entrance.
                            </p>
                        </CardContent>
                    </Card>
                </Appear>
            </AnimatePresence>
        </div>
    );
}

function ReactionsDemo() {
    const [hops, setHops] = useState<Record<Species, number>>(() =>
        SPECIES.reduce(
            (acc, s) => ({ ...acc, [s]: 0 }),
            {} as Record<Species, number>,
        ),
    );

    const triggerHop = useCallback((s: Species) => {
        setHops((h) => ({ ...h, [s]: h[s] + 1 }));
    }, []);

    return (
        <ul className="flex flex-wrap gap-10">
            {SPECIES.map((s) => (
                <li key={s} className="flex flex-col items-center gap-3">
                    <AnimatedPet
                        species={s}
                        size={120}
                        reaction={hops[s]}
                        title={SPECIES_LABELS[s]}
                    />
                    <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => triggerHop(s)}
                    >
                        Hop!
                    </Button>
                </li>
            ))}
        </ul>
    );
}

export function MotionSection() {
    return (
        <section
            id="motion"
            aria-labelledby="motion-h2"
            className="scroll-mt-20"
        >
            <h2 id="motion-h2" className="font-display text-heading text-ink">
                Motion
            </h2>
            <p className="mt-2 text-body text-ink-muted">
                With reduced motion enabled in your OS, everything becomes a
                short cross-fade.
            </p>

            <div className="mt-10">
                <h3 className="font-display text-title text-ink">Appear</h3>
                <p className="mt-4 text-body text-ink-muted">
                    Remounting a card with <code>&lt;Appear&gt;</code>
                </p>
                <div className="mt-4 max-w-md">
                    <AppearReplay />
                </div>
            </div>

            <div className="mt-14">
                <h3 className="font-display text-title text-ink">
                    Animated list
                </h3>
                <p className="mt-4 text-body text-ink-muted">
                    Reorder, add and remove — layout slides to the new position
                </p>
                <div className="mt-4 grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div>
                        <p className="mb-3 uppercase text-label text-ink-muted">
                            Play mode
                        </p>
                        <QueueDemo />
                    </div>
                    <div>
                        <p className="mb-3 uppercase text-label text-ink-muted">
                            Work mode
                        </p>
                        <ModeProvider mode="work">
                            <QueueDemo />
                        </ModeProvider>
                    </div>
                </div>
            </div>

            <div className="mt-14">
                <h3 className="font-display text-title text-ink">
                    Pet reactions
                </h3>
                <p className="mt-4 text-body text-ink-muted">
                    Blink by themselves · wiggle on hover · tap Hop!
                </p>
                <div className="mt-6">
                    <ReactionsDemo />
                </div>
            </div>
        </section>
    );
}
