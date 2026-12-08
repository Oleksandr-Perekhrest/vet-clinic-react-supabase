// outsource dependencies
import type * as React from "react";
import { AlertDialog as AlertDialogPrimitive } from "radix-ui";

// local dependencies
import { cn } from "@/lib/utils";
import { useMode } from "@/components/ui/mode";
import { Button } from "@/components/ui/button";

function AlertDialog({
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
    return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

function AlertDialogTrigger({
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
    return (
        <AlertDialogPrimitive.Trigger
            data-slot="alert-dialog-trigger"
            {...props}
        />
    );
}

function AlertDialogPortal({
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Portal>) {
    return (
        <AlertDialogPrimitive.Portal
            data-slot="alert-dialog-portal"
            {...props}
        />
    );
}

function AlertDialogOverlay({
    className,
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
    const mode = useMode();
    return (
        <AlertDialogPrimitive.Overlay
            data-slot="alert-dialog-overlay"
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

function AlertDialogContent({
    className,
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content>) {
    const mode = useMode();
    return (
        <AlertDialogPortal>
            <AlertDialogOverlay />
            <AlertDialogPrimitive.Content
                data-slot="alert-dialog-content"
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
            />
        </AlertDialogPortal>
    );
}

function AlertDialogHeader({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-dialog-header"
            className={cn("flex flex-col gap-2", className)}
            {...props}
        />
    );
}

function AlertDialogFooter({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-dialog-footer"
            className={cn("flex justify-end gap-3 pt-4", className)}
            {...props}
        />
    );
}

function AlertDialogTitle({
    className,
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
    return (
        <AlertDialogPrimitive.Title
            data-slot="alert-dialog-title"
            className={cn("font-display text-title text-ink", className)}
            {...props}
        />
    );
}

function AlertDialogDescription({
    className,
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
    return (
        <AlertDialogPrimitive.Description
            data-slot="alert-dialog-description"
            className={cn("text-body text-ink-muted", className)}
            {...props}
        />
    );
}

function AlertDialogAction({
    className,
    variant = "danger",
    size,
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action> &
    Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
    return (
        <Button variant={variant} size={size} asChild>
            <AlertDialogPrimitive.Action
                data-slot="alert-dialog-action"
                className={cn(className)}
                {...props}
            />
        </Button>
    );
}

function AlertDialogCancel({
    className,
    variant = "secondary",
    size,
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel> &
    Pick<React.ComponentProps<typeof Button>, "variant" | "size">) {
    return (
        <Button variant={variant} size={size} asChild>
            <AlertDialogPrimitive.Cancel
                data-slot="alert-dialog-cancel"
                className={cn(className)}
                {...props}
            />
        </Button>
    );
}

export {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogOverlay,
    AlertDialogPortal,
    AlertDialogTitle,
    AlertDialogTrigger,
};
