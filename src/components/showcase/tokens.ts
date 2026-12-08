export interface ColorToken {
    name: string;
    cssVar: string;
    usage: string;
}

export interface ColorGroup {
    label: string;
    tokens: ColorToken[];
}

export interface TextStyleToken {
    name: string;
    classes: string;
    sample: string;
    size: string;
    lineHeight: string;
    weight: string;
}

export interface RadiusToken {
    name: string;
    value: string;
    className: string;
}

export type ShadowBorderToken =
    | { type: "shadow"; name: string; shadowClass: string; description: string }
    | {
          type: "border";
          name: string;
          borderClasses: string;
          description: string;
      };

export const colorGroups: ColorGroup[] = [
    {
        label: "Surfaces & text",
        tokens: [
            {
                name: "canvas",
                cssVar: "--color-canvas",
                usage: "Page background behind every screen",
            },
            {
                name: "surface",
                cssVar: "--color-surface",
                usage: "Cards, panels, tables, inputs, dialogs",
            },
            {
                name: "surface-sunken",
                cssVar: "--color-surface-sunken",
                usage: "Wells inside cards, empty states, Work selected rows",
            },
            {
                name: "ink",
                cssVar: "--color-ink",
                usage: "All text and headings; Play outlines and shadows",
            },
            {
                name: "ink-muted",
                cssVar: "--color-ink-muted",
                usage: "Secondary text: species, times, labels",
            },
            {
                name: "line-calm",
                cssVar: "--color-line-calm",
                usage: "Control borders in Work mode (3:1)",
            },
            {
                name: "line-hairline",
                cssVar: "--color-line-hairline",
                usage: "Decorative row dividers only, never a control’s boundary",
            },
            {
                name: "focus-ring",
                cssVar: "--color-focus-ring",
                usage: "Keyboard focus ring (alias of ink)",
            },
        ],
    },
    {
        label: "Fills",
        tokens: [
            {
                name: "coral",
                cssVar: "--color-coral",
                usage: "Primary action, ink text on it",
            },
            {
                name: "coral-hover",
                cssVar: "--color-coral-hover",
                usage: "Primary action hover",
            },
            {
                name: "mint",
                cssVar: "--color-mint",
                usage: "Confirm and success, ink text on it",
            },
            {
                name: "mint-deep",
                cssVar: "--color-mint-deep",
                usage: "Success text and icons on light backgrounds",
            },
            {
                name: "sunny",
                cssVar: "--color-sunny",
                usage: "Attention and “your turn”, ink text on it",
            },
            {
                name: "sky",
                cssVar: "--color-sky",
                usage: "Info and calm accents, ink text on it",
            },
            {
                name: "berry",
                cssVar: "--color-berry",
                usage: "Danger only, white text on it",
            },
        ],
    },
    {
        label: "Tints",
        tokens: [
            {
                name: "coral-tint",
                cssVar: "--color-coral-tint",
                usage: "Notifications, current step",
            },
            {
                name: "mint-tint",
                cssVar: "--color-mint-tint",
                usage: "Success banner",
            },
            {
                name: "sunny-tint",
                cssVar: "--color-sunny-tint",
                usage: "Highlighted queue row, next-patient card",
            },
            {
                name: "sky-tint",
                cssVar: "--color-sky-tint",
                usage: "Info banner (“Queue is closed”)",
            },
            {
                name: "berry-tint",
                cssVar: "--color-berry-tint",
                usage: "Error banner, invalid field",
            },
        ],
    },
    {
        label: "Pet illustrations",
        tokens: [
            {
                name: "pet-tan",
                cssVar: "--color-pet-tan",
                usage: "Pet illustrations — dog fur",
            },
            {
                name: "pet-brown",
                cssVar: "--color-pet-brown",
                usage: "Pet illustrations — dog ears",
            },
            {
                name: "pet-grey",
                cssVar: "--color-pet-grey",
                usage: "Pet illustrations — raccoon fur",
            },
            {
                name: "pet-cream",
                cssVar: "--color-pet-cream",
                usage: "Pet illustrations — snouts and bellies",
            },
        ],
    },
];

export const textStyles: TextStyleToken[] = [
    {
        name: "display-xl",
        classes: "font-display text-display-xl",
        sample: "Welcome to Pawspital",
        size: "56px",
        lineHeight: "60px",
        weight: "700",
    },
    {
        name: "display-l",
        classes: "font-display text-display-l",
        sample: "My pets",
        size: "40px",
        lineHeight: "44px",
        weight: "600",
    },
    {
        name: "heading",
        classes: "font-display text-heading",
        sample: "Biscuit",
        size: "28px",
        lineHeight: "34px",
        weight: "600",
    },
    {
        name: "title",
        classes: "font-display text-title",
        sample: "Today's visits",
        size: "20px",
        lineHeight: "26px",
        weight: "600",
    },
    {
        name: "body-l",
        classes: "text-body-l",
        sample: "Pick a free slot and we will see you then.",
        size: "17px",
        lineHeight: "26px",
        weight: "400",
    },
    {
        name: "body",
        classes: "text-body",
        sample: "Next visit: Tue 10:30 with Dr. Moss",
        size: "15px",
        lineHeight: "22px",
        weight: "400",
    },
    {
        name: "body-strong",
        classes: "text-body-strong",
        sample: "Luna · Dog",
        size: "15px",
        lineHeight: "22px",
        weight: "700",
    },
    {
        name: "label",
        classes: "uppercase text-label",
        sample: "LIVE QUEUE",
        size: "13px",
        lineHeight: "18px",
        weight: "800",
    },
    {
        name: "caption",
        classes: "text-caption",
        sample: "Waiting 4 min",
        size: "13px",
        lineHeight: "18px",
        weight: "600",
    },
];

export const radiusTokens: RadiusToken[] = [
    { name: "sm", value: "10px", className: "rounded-sm" },
    { name: "md", value: "14px", className: "rounded-md" },
    { name: "lg", value: "22px", className: "rounded-lg" },
    { name: "pill", value: "999px", className: "rounded-pill" },
];

export const shadowBorderTokens: ShadowBorderToken[] = [
    {
        type: "shadow",
        name: "shadow-toy-sm",
        shadowClass: "shadow-toy-sm",
        description: "3px 3px 0 ink",
    },
    {
        type: "shadow",
        name: "shadow-toy",
        shadowClass: "shadow-toy",
        description: "4px 4px 0 ink",
    },
    {
        type: "shadow",
        name: "shadow-toy-lg",
        shadowClass: "shadow-toy-lg",
        description: "6px 6px 0 ink",
    },
    {
        type: "shadow",
        name: "shadow-pressed",
        shadowClass: "shadow-pressed",
        description: "1px 1px 0 ink",
    },
    {
        type: "shadow",
        name: "shadow-calm",
        shadowClass: "shadow-calm",
        description: "0 2px 0 line-hairline",
    },
    {
        type: "border",
        name: "border-bold",
        borderClasses: "border-bold border-ink",
        description: "2.5px solid ink",
    },
    {
        type: "border",
        name: "border-calm",
        borderClasses: "border-calm border-line-calm",
        description: "1.5px solid line-calm",
    },
];
