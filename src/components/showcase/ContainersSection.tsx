// outsource dependencies
import { CalendarDays } from "lucide-react";

// local dependencies
import { Button } from "@/components/ui/button";
import { ModeProvider } from "@/components/ui/mode";
import { Tabs, TabsList, TabsContent, TabsTrigger } from "@/components/ui/tabs";
import {
    Card,
    CardTitle,
    CardFooter,
    CardHeader,
    CardContent,
    CardDescription,
} from "@/components/ui/card";

export function ContainersSection() {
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

                <p className="mt-1 text-body text-ink-muted">Play mode</p>
                <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-3">
                    {/* Plain */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Biscuit · Cat</CardTitle>
                            <CardDescription>
                                Maine Coon, 3 years old
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="flex items-center gap-2 text-body text-ink-muted">
                                <CalendarDays className="size-4 shrink-0" />
                                Next visit: 10 Jan 2027
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Button variant="primary" size="sm">
                                Book visit
                            </Button>
                        </CardFooter>
                    </Card>

                    {/* Clickable */}
                    <Card interactive>
                        <CardHeader>
                            <CardTitle>Pepper · Dog</CardTitle>
                            <CardDescription>
                                Labrador, 2 years old
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="flex items-center gap-2 text-body text-ink-muted">
                                <CalendarDays className="size-4 shrink-0" />
                                Next visit: —
                            </p>
                        </CardContent>
                        <CardFooter>
                            <span className="text-caption text-ink-muted">
                                Hover / press / tab me
                            </span>
                        </CardFooter>
                    </Card>

                    {/* Selected */}
                    <Card selected>
                        <CardHeader>
                            <CardTitle>Mochi · Rabbit</CardTitle>
                            <CardDescription>
                                Holland Lop, 1 year old
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="flex items-center gap-2 text-body text-ink-muted">
                                <CalendarDays className="size-4 shrink-0" />
                                Next visit: 15 Jan 2027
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
                <ModeProvider mode="work" className="mt-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {/* Plain */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Biscuit · Cat</CardTitle>
                                <CardDescription>
                                    Maine Coon, 3 years old
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="flex items-center gap-2 text-body text-ink-muted">
                                    <CalendarDays className="size-4 shrink-0" />
                                    Next visit: 10 Jan 2027
                                </p>
                            </CardContent>
                            <CardFooter>
                                <Button variant="primary" size="sm">
                                    Book visit
                                </Button>
                            </CardFooter>
                        </Card>

                        {/* Clickable */}
                        <Card interactive>
                            <CardHeader>
                                <CardTitle>Pepper · Dog</CardTitle>
                                <CardDescription>
                                    Labrador, 2 years old
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="flex items-center gap-2 text-body text-ink-muted">
                                    <CalendarDays className="size-4 shrink-0" />
                                    Next visit: —
                                </p>
                            </CardContent>
                            <CardFooter>
                                <span className="text-caption text-ink-muted">
                                    Hover / press / tab me
                                </span>
                            </CardFooter>
                        </Card>

                        {/* Selected */}
                        <Card selected>
                            <CardHeader>
                                <CardTitle>Mochi · Rabbit</CardTitle>
                                <CardDescription>
                                    Holland Lop, 1 year old
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="flex items-center gap-2 text-body text-ink-muted">
                                    <CalendarDays className="size-4 shrink-0" />
                                    Next visit: 15 Jan 2027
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
                                    Biscuit · Cat · Exam Room 2
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-body text-ink-muted">
                                    Scheduled 09:30 · Annual check-up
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
        </section>
    );
}
