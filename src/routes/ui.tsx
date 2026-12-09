// outsource dependencies
import { createFileRoute } from "@tanstack/react-router";

// local dependencies
import { PetsSection } from "../components/showcase/PetsSection";
import { FormsSection } from "../components/showcase/FormsSection";
import { MotionSection } from "../components/showcase/MotionSection";
import { ControlsSection } from "../components/showcase/ControlsSection";
import { ContainersSection } from "../components/showcase/ContainersSection";
import { ClinicPartsSection } from "../components/showcase/ClinicPartsSection";
import { FoundationsSection } from "../components/showcase/FoundationsSection";

export const Route = createFileRoute("/ui")({
    component: function UIPage() {
        return (
            <div className="min-h-screen bg-canvas">
                <nav
                    aria-label="Page sections"
                    className="sticky top-0 z-10 border-b border-line-hairline bg-canvas"
                >
                    <div className="mx-auto flex max-w-[1120px] gap-6 px-4 py-3 md:px-12">
                        <a
                            href="#foundations"
                            className="text-body text-ink-muted transition-colors hover:text-ink"
                        >
                            Foundations
                        </a>
                        <a
                            href="#controls"
                            className="text-body text-ink-muted transition-colors hover:text-ink"
                        >
                            Controls
                        </a>
                        <a
                            href="#forms"
                            className="text-body text-ink-muted transition-colors hover:text-ink"
                        >
                            Forms
                        </a>
                        <a
                            href="#containers"
                            className="text-body text-ink-muted transition-colors hover:text-ink"
                        >
                            Containers
                        </a>
                        <a
                            href="#pets"
                            className="text-body text-ink-muted transition-colors hover:text-ink"
                        >
                            Pets
                        </a>
                        <a
                            href="#clinic"
                            className="text-body text-ink-muted transition-colors hover:text-ink"
                        >
                            Clinic parts
                        </a>
                        <a
                            href="#motion"
                            className="text-body text-ink-muted transition-colors hover:text-ink"
                        >
                            Motion
                        </a>
                    </div>
                </nav>

                <div className="mx-auto max-w-[1120px] px-4 py-8 md:px-12 md:py-12">
                    <h1 className="font-display text-display-l text-ink">
                        Pawspital UI
                    </h1>
                    <p className="mt-2 text-body-l text-ink-muted">
                        Design tokens and components for the Pawspital vet
                        clinic.
                    </p>

                    <div className="mt-16 space-y-24">
                        <FoundationsSection />
                        <ControlsSection />
                        <FormsSection />
                        <ContainersSection />
                        <PetsSection />
                        <ClinicPartsSection />
                        <MotionSection />
                    </div>
                </div>
            </div>
        );
    },
});
