// outsource dependencies
import { toast } from "sonner";
import { useState } from "react";
import { CalendarDays } from "lucide-react";

// local dependencies
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ModeProvider } from "@/components/ui/mode";
import { Skeleton } from "@/components/ui/skeleton";
import { PetAvatar } from "@/components/pets/PetAvatar";
import { type Species, SPECIES_LABELS } from "@/components/pets/species";
import { Tabs, TabsList, TabsContent, TabsTrigger } from "@/components/ui/tabs";
import {
    Table,
    TableRow,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
} from "@/components/ui/table";
import {
    Card,
    CardTitle,
    CardFooter,
    CardHeader,
    CardContent,
    CardDescription,
} from "@/components/ui/card";
import {
    Dialog,
    DialogTitle,
    DialogFooter,
    DialogHeader,
    DialogContent,
    DialogTrigger,
    DialogDescription,
} from "@/components/ui/dialog";
import {
    AlertDialog,
    AlertDialogTitle,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogContent,
    AlertDialogTrigger,
    AlertDialogDescription,
} from "@/components/ui/alert-dialog";

const VISITS = [
    {
        time: "10:00",
        pet: "Biscuit",
        species: "cat",
        owner: "Sam",
        doctor: "Dr. Moss",
        status: "Completed" as const,
        badge: "success" as const,
        selected: false,
    },
    {
        time: "10:30",
        pet: "Luna",
        species: "dog",
        owner: "Sam",
        doctor: "Dr. Max",
        status: "In progress" as const,
        badge: "info" as const,
        selected: true,
    },
    {
        time: "11:00",
        pet: "Pickles",
        species: "raccoon",
        owner: "Ana",
        doctor: "Dr. Moss",
        status: "Waiting" as const,
        badge: "neutral" as const,
        selected: false,
    },
    {
        time: "11:30",
        pet: "Bubbles",
        species: "fish",
        owner: "Ben",
        doctor: "Dr. Max",
        status: "Next" as const,
        badge: "attention" as const,
        selected: false,
    },
    {
        time: "12:00",
        pet: "Noodle",
        species: "snake",
        owner: "Ana",
        doctor: "Dr. Lee",
        status: "Cancelled" as const,
        badge: "danger" as const,
        selected: false,
    },
] satisfies {
    time: string;
    pet: string;
    species: Species;
    owner: string;
    doctor: string;
    status: string;
    badge: "success" | "info" | "neutral" | "attention" | "danger";
    selected: boolean;
}[];

export function ContainersSection() {
    const [tableLoading, setTableLoading] = useState(false);
    const [tableEmpty, setTableEmpty] = useState(false);
    const [bookOpen, setBookOpen] = useState(false);
    const [removeOpen, setRemoveOpen] = useState(false);

    return (
        <section
            id="containers"
            aria-labelledby="containers-h2"
            className="scroll-mt-20"
        >
            <h2
                id="containers-h2"
                className="font-display text-heading text-ink"
            >
                Containers
            </h2>

            {/* ── Cards ─────────────────────────────────── */}
            <div className="mt-10">
                <h3 className="font-display text-title text-ink">Cards</h3>

                <p className="mt-4 text-body text-ink-muted">Play mode</p>
                <p className="mt-1 text-caption text-ink-muted">
                    Second card is clickable — hover, press or Tab to it
                </p>
                <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
                    {/* Plain */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Biscuit · Cat</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="flex items-center gap-2 text-body text-ink-muted">
                                <CalendarDays className="size-4 shrink-0" />
                                Next visit: Tue 10:30 with Dr. Moss
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="primary" size="sm">
                                Book visit
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Clickable — Card merges onto the <button>; Slot provides focus + activation */}
                    <Card asChild>
                        <button type="button">
                            <CardHeader>
                                <CardTitle>Luna · Dog</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="text-body text-ink-muted">
                                    No upcoming visits
                                </p>
                                <p className="mt-1 text-caption text-ink-muted">
                                    Last visit: Tue 10:30 · 4 min
                                </p>
                            </CardContent>
                        </button>
                    </Card>

                    {/* Selected */}
                    <Card selected>
                        <CardHeader>
                            <CardTitle>Pickles · Raccoon</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="flex items-center gap-2 text-body text-ink-muted">
                                <CalendarDays className="size-4 shrink-0" />
                                Next visit: Tue 10:30 with Dr. Moss
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="secondary" size="sm">
                                View record
                            </Button>
                        </CardFooter>
                    </Card>
                </div>

                <p className="mt-10 text-body text-ink-muted">
                    Work mode (ModeProvider)
                </p>
                <p className="mt-1 text-caption text-ink-muted">
                    Second card is clickable — hover, press or Tab to it
                </p>
                <ModeProvider mode="work" className="mt-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {/* Plain */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Biscuit · Cat</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="flex items-center gap-2 text-body text-ink-muted">
                                    <CalendarDays className="size-4 shrink-0" />
                                    Next visit: Tue 10:30 with Dr. Moss
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button variant="primary" size="sm">
                                    Book visit
                                </Button>
                            </CardFooter>
                        </Card>

                        {/* Clickable */}
                        <Card asChild>
                            <button type="button">
                                <CardHeader>
                                    <CardTitle>Luna · Dog</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-body text-ink-muted">
                                        No upcoming visits
                                    </p>
                                    <p className="mt-1 text-caption text-ink-muted">
                                        Last visit: Tue 10:30 · 4 min
                                    </p>
                                </CardContent>
                            </button>
                        </Card>

                        {/* Selected */}
                        <Card selected>
                            <CardHeader>
                                <CardTitle>Pickles · Raccoon</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="flex items-center gap-2 text-body text-ink-muted">
                                    <CalendarDays className="size-4 shrink-0" />
                                    Next visit: Tue 10:30 with Dr. Moss
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button variant="secondary" size="sm">
                                    View record
                                </Button>
                            </CardFooter>
                        </Card>

                        {/* Emphasis — retains Play-mode shadow + border even in Work */}
                        <Card emphasis>
                            <CardHeader>
                                <CardTitle>Next patient</CardTitle>
                                <CardDescription>
                                    Bubbles · Fish
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-body text-ink-muted">
                                    Room 2 · Tue 10:30
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button variant="confirm" size="sm">
                                    Start visit
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>
                </ModeProvider>
            </div>

            {/* ── Tabs ──────────────────────────────────── */}
            <div className="mt-14">
                <h3 className="font-display text-title text-ink">Tabs</h3>

                <p className="mt-4 text-body text-ink-muted">Play mode</p>
                <div className="mt-4">
                    <Tabs defaultValue="pets">
                        <TabsList>
                            <TabsTrigger value="pets">My pets</TabsTrigger>
                            <TabsTrigger value="visits">Visits</TabsTrigger>
                            <TabsTrigger value="queue">Queue</TabsTrigger>
                        </TabsList>
                        <TabsContent value="pets">
                            <p className="text-body text-ink-muted">
                                Your pets will appear here.
                            </p>
                        </TabsContent>
                        <TabsContent value="visits">
                            <p className="text-body text-ink-muted">
                                Visit history will appear here.
                            </p>
                        </TabsContent>
                        <TabsContent value="queue">
                            <p className="text-body text-ink-muted">
                                Queue status will appear here.
                            </p>
                        </TabsContent>
                    </Tabs>
                </div>

                <p className="mt-10 text-body text-ink-muted">
                    Work mode (ModeProvider)
                </p>
                <ModeProvider mode="work" className="mt-4 space-y-8">
                    <Tabs defaultValue="metrics">
                        <TabsList>
                            <TabsTrigger value="metrics">Metrics</TabsTrigger>
                            <TabsTrigger value="admin">
                                Administration
                            </TabsTrigger>
                        </TabsList>
                        <TabsContent value="metrics">
                            <p className="text-body text-ink-muted">
                                Clinic metrics will appear here.
                            </p>
                        </TabsContent>
                        <TabsContent value="admin">
                            <p className="text-body text-ink-muted">
                                Administration panel will appear here.
                            </p>
                        </TabsContent>
                    </Tabs>

                    <Tabs defaultValue="today">
                        <TabsList>
                            <TabsTrigger value="today">Today</TabsTrigger>
                            <TabsTrigger value="7days">7 days</TabsTrigger>
                            <TabsTrigger value="30days">30 days</TabsTrigger>
                        </TabsList>
                        <TabsContent value="today">
                            <p className="text-body text-ink-muted">
                                Today's data.
                            </p>
                        </TabsContent>
                        <TabsContent value="7days">
                            <p className="text-body text-ink-muted">
                                Last 7 days.
                            </p>
                        </TabsContent>
                        <TabsContent value="30days">
                            <p className="text-body text-ink-muted">
                                Last 30 days.
                            </p>
                        </TabsContent>
                    </Tabs>
                </ModeProvider>
            </div>

            {/* ── Table ─────────────────────────────────── */}
            <div className="mt-14">
                <h3 className="font-display text-title text-ink">Table</h3>
                <p className="mt-1 text-caption text-ink-muted">
                    Work mode only
                </p>

                <ModeProvider mode="work" className="mt-4">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="text-body-strong text-ink">
                            Today's visits
                        </span>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setTableLoading((v) => !v)}
                        >
                            {tableLoading ? "Hide loading" : "Show loading"}
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setTableEmpty((v) => !v)}
                        >
                            {tableEmpty ? "Hide empty" : "Show empty"}
                        </Button>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Time</TableHead>
                                <TableHead>Pet</TableHead>
                                <TableHead>Owner</TableHead>
                                <TableHead>Doctor</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {tableLoading ? (
                                <>
                                    {Array.from({ length: 3 }).map((_, i) => (
                                        <TableRow key={i}>
                                            <TableCell>
                                                <Skeleton className="h-5 w-12" />
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Skeleton className="size-8 shrink-0 rounded-full" />
                                                    <div className="flex min-h-10 flex-col justify-center space-y-1.5">
                                                        <Skeleton className="h-4 w-20" />
                                                        <Skeleton className="h-3 w-14" />
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Skeleton className="h-4 w-10" />
                                            </TableCell>
                                            <TableCell>
                                                <Skeleton className="h-4 w-16" />
                                            </TableCell>
                                            <TableCell>
                                                <Skeleton className="h-5 w-20 rounded-pill" />
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </>
                            ) : tableEmpty ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="bg-surface-sunken text-center text-ink-muted"
                                    >
                                        No visits today
                                    </TableCell>
                                </TableRow>
                            ) : (
                                <>
                                    {VISITS.map((v) => (
                                        <TableRow
                                            key={v.pet}
                                            data-selected={
                                                v.selected ? "" : undefined
                                            }
                                        >
                                            <TableCell>{v.time}</TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <PetAvatar
                                                        species={v.species}
                                                        size={32}
                                                        decorative
                                                    />
                                                    <div>
                                                        <div className="text-body-strong">
                                                            {v.pet}
                                                        </div>
                                                        <div className="text-caption text-ink-muted">
                                                            {
                                                                SPECIES_LABELS[
                                                                    v.species
                                                                ]
                                                            }
                                                        </div>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell>{v.owner}</TableCell>
                                            <TableCell>{v.doctor}</TableCell>
                                            <TableCell>
                                                <Badge variant={v.badge}>
                                                    {v.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </>
                            )}
                        </TableBody>
                    </Table>
                </ModeProvider>
            </div>

            {/* ── Dialogs & toasts ──────────────────────── */}
            <div className="mt-14">
                <h3 className="font-display text-title text-ink">
                    Dialogs & toasts
                </h3>

                <p className="mt-4 text-body text-ink-muted">Play mode</p>
                <div className="mt-4 flex flex-wrap gap-3">
                    <Dialog open={bookOpen} onOpenChange={setBookOpen}>
                        <DialogTrigger asChild>
                            <Button variant="primary">Book a visit</Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Book a visit</DialogTitle>
                                <DialogDescription>
                                    Biscuit · Tue 10:30 with Dr. Moss
                                </DialogDescription>
                            </DialogHeader>
                            <DialogFooter>
                                <Button
                                    variant="secondary"
                                    onClick={() => setBookOpen(false)}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    variant="confirm"
                                    onClick={() => {
                                        setBookOpen(false);
                                        toast.success(
                                            "Visit booked for Biscuit",
                                        );
                                    }}
                                >
                                    Confirm
                                </Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>

                <p className="mt-10 text-body text-ink-muted">
                    Work mode (ModeProvider)
                </p>
                <ModeProvider mode="work" className="mt-4">
                    <AlertDialog open={removeOpen} onOpenChange={setRemoveOpen}>
                        <AlertDialogTrigger asChild>
                            <Button variant="danger">Remove Dr. Lee</Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>
                                    Remove Dr. Lee?
                                </AlertDialogTitle>
                                <AlertDialogDescription>
                                    Their 3 upcoming visits will move to other
                                    doctors.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    onClick={() => {
                                        toast.info(
                                            "Dr. Lee removed · 3 visits reassigned",
                                        );
                                    }}
                                >
                                    Remove
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </ModeProvider>

                <p className="mt-10 text-body text-ink-muted">Toast types</p>
                <div className="mt-4 flex flex-wrap gap-3">
                    <Button
                        variant="secondary"
                        onClick={() => toast.success("Visit booked")}
                    >
                        Visit booked
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={() => toast.info("Queue is closed")}
                    >
                        Queue is closed
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={() =>
                            toast.error(
                                "Couldn't book this slot — it was just taken",
                            )
                        }
                    >
                        Couldn&apos;t book this slot
                    </Button>
                </div>
            </div>
        </section>
    );
}
