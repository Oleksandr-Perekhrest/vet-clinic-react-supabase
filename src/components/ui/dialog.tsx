// outsource dependencies
import { X } from "lucide-react";
import type * as React from "react";
import { Dialog as DialogPrimitive } from "radix-ui";

// local dependencies
import { cn } from "@/lib/utils";
import { useMode } from "@/components/ui/mode";
import { Button } from "@/components/ui/button";

function Dialog({
    ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>) {
    return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({
    ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
    return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({
    ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
    return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({
    ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>) {
    return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
    className,
    ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
    const mode = useMode();
    return (
        <DialogPrimitive.Overlay
            data-slot="dialog-overlay"
            data-mode={mode}
            className={cn(
                "fixed inset-0 z-50 bg-ink/40",
                "data-open:animate-in data-open:fade-in-0",
                "data-closed:animate-out data-closed:fade-out-0",
                "data-open:duration-[320ms] data-closed:duration-[200ms]",
                "motion-reduce:data-open:duration-[120ms] motion-reduce:data-closed:duration-[120ms]",
                className,
            )}
            {...props}
        />
    );
}

function DialogContent({
    className,
    children,
    showCloseButton = true,
    ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
    showCloseButton?: boolean;
}) {
    const mode = useMode();
    return (
        <DialogPortal>
            <DialogOverlay />
            <DialogPrimitive.Content
                data-slot="dialog-content"
                data-mode={mode}
                className={cn(
                    "fixed top-1/2 left-1/2 z-50 w-full -translate-x-1/2 -translate-y-1/2 outline-none",
                    "max-w-[calc(100%-2rem)] sm:max-w-[480px]",
                    "bg-surface border-bold border-ink rounded-lg shadow-toy-lg p-6",
                    "work:border-calm work:border-line-calm work:shadow-calm work:p-5",
                    "data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95",
                    "data-open:duration-[320ms] data-open:ease-out",
                    "data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
                    "data-closed:duration-[200ms] data-closed:ease-in",
                    "motion-reduce:data-open:zoom-in-100 motion-reduce:data-closed:zoom-out-100",
                    "motion-reduce:data-open:duration-[120ms] motion-reduce:data-closed:duration-[120ms]",
                    className,
                )}
                {...props}
            >
                {children}
                {showCloseButton && (
                    <DialogPrimitive.Close asChild>
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label="Close"
                            className="absolute top-2 right-2"
                        >
                            <X />
                        </Button>
                    </DialogPrimitive.Close>
                )}
            </DialogPrimitive.Content>
        </DialogPortal>
    );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="dialog-header"
            className={cn("flex flex-col gap-2", className)}
            {...props}
        />
    );
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="dialog-footer"
            className={cn("flex justify-end gap-3 pt-4", className)}
            {...props}
        />
    );
}

function DialogTitle({
    className,
    ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>) {
    return (
        <DialogPrimitive.Title
            data-slot="dialog-title"
            className={cn("font-display text-title text-ink", className)}
            {...props}
        />
    );
}

function DialogDescription({
    className,
    ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
    return (
        <DialogPrimitive.Description
            data-slot="dialog-description"
            className={cn("text-body text-ink-muted", className)}
            {...props}
        />
    );
}

export {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger,
};
