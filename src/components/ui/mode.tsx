// outsource dependencies
import type * as React from "react";
import { use, createContext } from "react";

type Mode = "play" | "work";

const ModeContext = createContext<Mode>("play");

function ModeProvider({
    mode,
    children,
    className,
    ...divProps
}: React.ComponentProps<"div"> & { mode: Mode }) {
    return (
        <ModeContext.Provider value={mode}>
            <div {...divProps} data-mode={mode} className={className}>
                {children}
            </div>
        </ModeContext.Provider>
    );
}

function useMode(): Mode {
    return use(ModeContext);
}

export type { Mode };
export { ModeProvider, useMode };
