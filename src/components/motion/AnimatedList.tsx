// outsource dependencies
import type { ReactNode } from "react";
import type { Transition } from "motion/react";
import { motion, AnimatePresence } from "motion/react";

// local dependencies
import { cn } from "@/lib/utils";
import { useMode } from "@/components/ui/mode";
import { spring, useMotionPreset } from "@/lib/motion";

const workLayoutTransition: Transition = { duration: 0.2, ease: "easeOut" };

type AnimatedListProps<T> = {
    items: T[];
    getKey: (item: T) => string;
    renderItem: (item: T, index: number) => ReactNode;
    className?: string;
    itemClassName?: string;
};

export function AnimatedList<T>({
    items,
    getKey,
    renderItem,
    className,
    itemClassName,
}: AnimatedListProps<T>) {
    const mode = useMode();
    const preset = useMotionPreset();
    const enterVariants = mode === "work" ? preset.fadeIn : preset.dropIn;
    const layoutTransition = mode === "work" ? workLayoutTransition : spring;

    return (
        <ul className={cn("list-none p-0 m-0", className)}>
            <AnimatePresence mode="popLayout" initial={false}>
                {items.map((item, index) => (
                    <motion.li
                        layout
                        key={getKey(item)}
                        className={itemClassName}
                        variants={enterVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                        transition={{ layout: layoutTransition }}
                    >
                        {renderItem(item, index)}
                    </motion.li>
                ))}
            </AnimatePresence>
        </ul>
    );
}
