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
                usage: "Page background",
            },
            {
                name: "surface",
                cssVar: "--color-surface",
                usage: "Card/panel background",
            },
            {
                name: "surface-sunken",
                cssVar: "--color-surface-sunken",
                usage: "Recessed areas",
            },
            { name: "ink", cssVar: "--color-ink", usage: "Primary text" },
            {
                name: "ink-muted",
                cssVar: "--color-ink-muted",
                usage: "Secondary text",
            },
            {
                name: "line-calm",
                cssVar: "--color-line-calm",
                usage: "Dividers",
            },
            {
                name: "line-hairline",
                cssVar: "--color-line-hairline",
                usage: "Subtle borders",
            },
        ],
    },
    {
        label: "Fills",
        tokens: [
            { name: "coral", cssVar: "--color-coral", usage: "Primary action" },
            {
                name: "coral-hover",
                cssVar: "--color-coral-hover",
                usage: "Primary action hover",
            },
            {
                name: "mint",
                cssVar: "--color-mint",
                usage: "Success / confirm",
            },
            {
                name: "mint-deep",
                cssVar: "--color-mint-deep",
                usage: "Success text on tint",
            },
            {
                name: "sunny",
                cssVar: "--color-sunny",
                usage: "Warning / highlight",
            },
            { name: "sky", cssVar: "--color-sky", usage: "Info / link" },
            { name: "berry", cssVar: "--color-berry", usage: "Danger / alert" },
        ],
    },
    {
        label: "Tints",
        tokens: [
            {
                name: "coral-tint",
                cssVar: "--color-coral-tint",
                usage: "Coral background",
            },
            {
                name: "mint-tint",
                cssVar: "--color-mint-tint",
                usage: "Mint background",
            },
            {
                name: "sunny-tint",
                cssVar: "--color-sunny-tint",
                usage: "Sunny background",
            },
            {
                name: "sky-tint",
                cssVar: "--color-sky-tint",
                usage: "Sky background",
            },
            {
                name: "berry-tint",
                cssVar: "--color-berry-tint",
                usage: "Berry background",
            },
        ],
    },
    {
        label: "Pet illustrations",
        tokens: [
            {
                name: "pet-tan",
                cssVar: "--color-pet-tan",
                usage: "Golden / tabby fur",
            },
            {
                name: "pet-brown",
                cssVar: "--color-pet-brown",
                usage: "Brown fur",
            },
            { name: "pet-grey", cssVar: "--color-pet-grey", usage: "Grey fur" },
            {
                name: "pet-cream",
                cssVar: "--color-pet-cream",
                usage: "Cream fur",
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
    { name: "sm", value: "10px" },
    { name: "md", value: "14px" },
    { name: "lg", value: "22px" },
    { name: "pill", value: "999px" },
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
