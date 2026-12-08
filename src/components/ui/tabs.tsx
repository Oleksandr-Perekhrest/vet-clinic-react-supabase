// outsource dependencies
import type * as React from "react";
import { Tabs as TabsPrimitive } from "radix-ui";

// local dependencies
import { cn } from "@/lib/utils";

function Tabs({ ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
    return <TabsPrimitive.Root data-slot="tabs" {...props} />;
}

function TabsList({
    className,
    ...props
}: React.ComponentProps<typeof TabsPrimitive.List>) {
    return (
        <TabsPrimitive.List
            data-slot="tabs-list"
            className={cn(
                "inline-flex items-center rounded-pill bg-surface-sunken p-1 gap-1",
                "border-bold border-ink",
                "work:border-calm work:border-line-calm",
                className,
            )}
            {...props}
        />
    );
}

function TabsTrigger({
    className,
    ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
    return (
        <TabsPrimitive.Trigger
            data-slot="tabs-trigger"
            className={cn(
                "inline-flex items-center justify-center whitespace-nowrap select-none cursor-pointer",
                "rounded-pill px-4 h-9 font-display text-[15px] font-semibold text-ink-muted",
                "transition-colors duration-[120ms] ease-out",
                "hover:text-ink",
                "data-[state=active]:bg-surface data-[state=active]:text-ink",
                "data-[state=active]:border-bold data-[state=active]:border-ink data-[state=active]:shadow-toy-sm",
                "work:data-[state=active]:border-calm work:data-[state=active]:shadow-none",
                "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring",
                "focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas",
                "disabled:pointer-events-none disabled:opacity-50",
                className,
            )}
            {...props}
        />
    );
}

function TabsContent({
    className,
    ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
    return (
        <TabsPrimitive.Content
            data-slot="tabs-content"
            className={cn(
                "mt-4",
                "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-focus-ring",
                "focus-visible:ring-offset-[3px] focus-visible:ring-offset-canvas",
                className,
            )}
            {...props}
        />
    );
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
