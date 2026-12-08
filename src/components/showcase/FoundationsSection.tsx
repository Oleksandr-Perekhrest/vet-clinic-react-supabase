// local dependencies
import type { ColorToken } from "./tokens";
import {
    textStyles,
    colorGroups,
    radiusTokens,
    shadowBorderTokens,
} from "./tokens";

function resolveColor(cssVar: string): string {
    return getComputedStyle(document.documentElement)
        .getPropertyValue(cssVar)
        .trim();
}

function ColorSwatch({ token }: { token: ColorToken }) {
    return (
        <div>
            <div
                className="h-14 w-full rounded-md border-bold border-ink"
                style={{ background: `var(${token.cssVar})` }}
            />
            <p className="mt-1.5 text-body-strong">{token.name}</p>
            <p className="font-mono text-caption text-ink-muted">
                {resolveColor(token.cssVar)}
            </p>
            <p className="text-caption text-ink-muted">{token.usage}</p>
        </div>
    );
}

export function FoundationsSection() {
    return (
        <section
            id="foundations"
            aria-labelledby="foundations-h2"
            className="scroll-mt-20"
        >
            <h2
                id="foundations-h2"
                className="font-display text-heading text-ink"
            >
                Foundations
            </h2>

            <div className="mt-10">
                <h3 className="font-display text-title text-ink">Colors</h3>
                <div className="mt-6 space-y-10">
                    {colorGroups.map((group) => (
                        <div key={group.label}>
                            <p className="mb-4 uppercase text-label text-ink-muted">
                                {group.label}
                            </p>
                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                                {group.tokens.map((token) => (
                                    <ColorSwatch
                                        key={token.name}
                                        token={token}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-14">
                <h3 className="font-display text-title text-ink">Typography</h3>
                <div className="mt-6 divide-y divide-line-hairline">
                    {textStyles.map((style) => (
                        <div key={style.name} className="py-5">
                            <div className="mb-2 flex items-center gap-3">
                                <span className="uppercase text-label text-ink-muted">
                                    {style.name}
                                </span>
                                <span className="text-caption text-ink-muted">
                                    {style.size} / {style.lineHeight} ·{" "}
                                    {style.weight}
                                </span>
                            </div>
                            <p className={style.classes}>{style.sample}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-14">
                <h3 className="font-display text-title text-ink">Radius</h3>
                <div className="mt-6 flex flex-wrap gap-8">
                    {radiusTokens.map((r) => (
                        <div
                            key={r.name}
                            className="flex flex-col items-center gap-2"
                        >
                            <div
                                className="h-16 w-24 bg-surface border-bold border-ink shadow-toy-sm"
                                style={{
                                    borderRadius: `var(--radius-${r.name})`,
                                }}
                            />
                            <p className="text-body-strong">radius-{r.name}</p>
                            <p className="text-caption text-ink-muted">
                                {r.value}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-14">
                <h3 className="font-display text-title text-ink">
                    Shadows & borders
                </h3>
                <div className="mt-6 flex flex-wrap gap-10">
                    {shadowBorderTokens.map((token) => (
                        <div
                            key={token.name}
                            className="flex flex-col items-center gap-3"
                        >
                            {token.type === "shadow" ? (
                                <div
                                    className={`h-16 w-28 rounded-md bg-surface border-bold border-ink ${token.shadowClass}`}
                                />
                            ) : (
                                <div
                                    className={`h-16 w-28 rounded-md bg-surface ${token.borderClasses}`}
                                />
                            )}
                            <p className="text-body-strong">{token.name}</p>
                            <p className="text-caption text-ink-muted">
                                {token.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
