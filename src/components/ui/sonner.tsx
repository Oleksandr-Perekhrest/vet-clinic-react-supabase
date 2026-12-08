// outsource dependencies
import { Info, CircleCheck, CircleAlert } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
    return (
        <Sonner
            position="bottom-right"
            toastOptions={{
                unstyled: true,
                classNames: {
                    // Full layout — sonner no longer provides it when unstyled
                    toast: [
                        "flex items-start gap-3 w-[356px] p-4",
                        "bg-surface border-bold border-ink rounded-lg shadow-toy",
                        "text-body text-ink",
                        // Let the content area fill the remaining horizontal space
                        "[&_[data-content]]:flex-1",
                    ].join(" "),
                    title: "text-body-strong",
                    description: "text-body text-ink-muted",
                    // Per-type background overrides
                    success: "bg-mint-tint",
                    info: "bg-sky-tint",
                    error: "bg-berry-tint",
                    // Pre-styled for future use; mirrors Button size="sm"
                    actionButton:
                        "h-9 px-3 text-[15px] font-display font-semibold rounded-md border-bold border-ink bg-coral text-ink shadow-toy",
                    cancelButton:
                        "h-9 px-3 text-[15px] font-display font-semibold rounded-md border-bold border-ink bg-surface text-ink shadow-toy",
                    // Hide close button by default; callers opt in via closeButton prop
                    closeButton: "hidden",
                },
                duration: 4000,
            }}
            icons={{
                success: (
                    <CircleCheck
                        className="size-5 text-mint-deep"
                        strokeWidth={2.25}
                    />
                ),
                // sky on sky-tint is ~2:1 — below the 3:1 icon minimum; use ink instead
                info: <Info className="size-5 text-ink" strokeWidth={2.25} />,
                error: (
                    <CircleAlert
                        className="size-5 text-berry"
                        strokeWidth={2.25}
                    />
                ),
            }}
            {...props}
        />
    );
}

export { Toaster };
