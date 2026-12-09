// outsource dependencies
import { motion } from "motion/react";
import type { ReactNode } from "react";

// local dependencies
import { useMode } from "@/components/ui/mode";
import { useMotionPreset } from "@/lib/motion";

type AppearProps = {
    children: ReactNode;
    className?: string;
};

export function Appear({ children, className }: AppearProps) {
    const mode = useMode();
    const preset = useMotionPreset();
    const variants = mode === "work" ? preset.fadeIn : preset.popIn;

    return (
        <motion.div
            className={className}
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
        >
            {children}
        </motion.div>
    );
}
