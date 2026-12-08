// outsource dependencies
import type * as React from "react";
import { Info, CircleCheck, CircleAlert } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
    return (
        <Sonner
            position="bottom-right"
            toastOptions={{
                classNames: {
                    toast: "bg-surface border-bold border-ink rounded-lg shadow-toy text-body text-ink",
                    title: "text-body-strong",
                    description: "text-body text-ink-muted",
                    success: "bg-mint-tint",
                    info: "bg-sky-tint",
                    error: "bg-berry-tint",
                },
                duration: 4000,
            }}
            icons={{
                success: <CircleCheck className="size-4 text-mint-deep" />,
                info: <Info className="size-4 text-sky" />,
                error: <CircleAlert className="size-4 text-berry" />,
            }}
            style={
                {
                    "--normal-bg": "var(--color-surface)",
                    "--normal-text": "var(--color-ink)",
                    "--normal-border": "var(--color-ink)",
                    "--success-bg": "var(--color-mint-tint)",
                    "--success-border": "var(--color-ink)",
                    "--error-bg": "var(--color-berry-tint)",
                    "--error-border": "var(--color-ink)",
                    "--border-radius": "var(--radius-lg)",
                } as React.CSSProperties
            }
            {...props}
        />
    );
}

export { Toaster };
