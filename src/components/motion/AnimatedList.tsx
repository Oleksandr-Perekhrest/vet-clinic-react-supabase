// outsource dependencies
import type { ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

// local dependencies
import { useMode } from "@/components/ui/mode";
import { useMotionPreset } from "@/lib/motion";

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

    return (
        <div className={className}>
            <AnimatePresence initial={false}>
                {items.map((item, index) => (
                    <motion.div
                        layout
                        key={getKey(item)}
                        className={itemClassName}
                        variants={enterVariants}
                        initial="initial"
                        animate="animate"
                        exit="exit"
                    >
                        {renderItem(item, index)}
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
