// outsource dependencies
import type * as React from "react";

// local dependencies
import { cn } from "@/lib/utils";

function Table({ className, ...props }: React.ComponentProps<"table">) {
    return (
        <div className="bg-surface overflow-x-auto rounded-lg border-calm border-line-calm shadow-calm">
            <table
                data-slot="table"
                className={cn(
                    "w-full border-separate border-spacing-0 text-body tabular-nums",
                    className,
                )}
                {...props}
            />
        </div>
    );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
    return (
        <thead data-slot="table-header" className={cn(className)} {...props} />
    );
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
    return (
        <tbody data-slot="table-body" className={cn(className)} {...props} />
    );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
    return (
        <tfoot data-slot="table-footer" className={cn(className)} {...props} />
    );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
    return (
        <tr
            data-slot="table-row"
            className={cn(
                "group transition-colors hover:bg-sunny-tint",
                "data-[selected]:bg-sunny-tint",
                "data-[selected]:[&>td:first-child]:rounded-l-sm",
                "data-[selected]:[&>td:last-child]:rounded-r-sm",
                "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-focus-ring",
                className,
            )}
            {...props}
        />
    );
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
    return (
        <th
            data-slot="table-head"
            className={cn(
                "border-b border-line-calm px-4 py-3 text-left text-label uppercase text-ink-muted",
                className,
            )}
            {...props}
        />
    );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
    return (
        <td
            data-slot="table-cell"
            className={cn(
                "border-b border-line-hairline px-4 py-3 text-body group-last:border-b-0",
                className,
            )}
            {...props}
        />
    );
}

function TableCaption({
    className,
    ...props
}: React.ComponentProps<"caption">) {
    return (
        <caption
            data-slot="table-caption"
            className={cn(
                "mt-4 text-left text-caption text-ink-muted",
                className,
            )}
            {...props}
        />
    );
}

export {
    Table,
    TableBody,
    TableCell,
    TableCaption,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
};
