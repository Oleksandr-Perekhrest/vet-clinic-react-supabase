// outsource dependencies
import { createCn } from "cn/config";

// Custom Pawspital tokens (text-body-*, border-bold/calm, rounded-pill) are absent from the
// default tailwind-merge class-group map; extend them so cn() deduplicates correctly.
export const cn = createCn({
    extend: {
        classGroups: {
            "font-size": [
                {
                    text: [
                        "display-xl",
                        "display-l",
                        "heading",
                        "title",
                        "body-l",
                        "body",
                        "body-strong",
                        "label",
                        "caption",
                    ],
                },
            ],
            "border-w": [{ border: ["bold", "calm"] }],
            rounded: [{ rounded: ["pill"] }],
            shadow: [
                { shadow: ["toy-sm", "toy", "toy-lg", "pressed", "calm"] },
            ],
        },
    },
});
