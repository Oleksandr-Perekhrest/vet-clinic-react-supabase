// outsource dependencies
import { z } from "zod";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";

// local dependencies
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ModeProvider } from "@/components/ui/mode";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import {
    Select,
    SelectItem,
    SelectValue,
    SelectContent,
    SelectTrigger,
} from "@/components/ui/select";

const petSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters.")
        .max(30, "Name must be at most 30 characters."),
    species: z.enum(["cat", "dog", "raccoon", "fish", "snake"], {
        error: "Please select a species.",
    }),
});

type PetValues = z.infer<typeof petSchema>;

function PetForm() {
    const [submitted, setSubmitted] = useState(false);
    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<PetValues>({
        resolver: zodResolver(petSchema),
        defaultValues: { name: "" },
    });

    return (
        <form
            onSubmit={handleSubmit(() => {
                setSubmitted(true);
                reset();
            })}
            className="flex w-full flex-col gap-4"
        >
            {submitted && (
                <p className="text-body text-mint-deep">Pet registered!</p>
            )}

            <Field>
                <FieldLabel htmlFor="pet-name">Pet name</FieldLabel>
                <Input
                    id="pet-name"
                    placeholder="e.g. Biscuit"
                    aria-invalid={!!errors.name}
                    {...register("name")}
                />
                <FieldError>{errors.name?.message}</FieldError>
            </Field>

            <Field>
                <FieldLabel htmlFor="pet-species">Species</FieldLabel>
                <Controller
                    name="species"
                    control={control}
                    render={({ field }) => (
                        <Select
                            value={field.value}
                            onValueChange={field.onChange}
                        >
                            <SelectTrigger
                                id="pet-species"
                                aria-invalid={!!errors.species}
                            >
                                <SelectValue placeholder="Pick a species" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="cat">Cat</SelectItem>
                                <SelectItem value="dog">Dog</SelectItem>
                                <SelectItem value="raccoon">Raccoon</SelectItem>
                                <SelectItem value="fish">Fish</SelectItem>
                                <SelectItem value="snake">Snake</SelectItem>
                            </SelectContent>
                        </Select>
                    )}
                />
                <FieldError>{errors.species?.message}</FieldError>
            </Field>

            <Button type="submit">Add pet</Button>
        </form>
    );
}

export function FormsSection() {
    return (
        <section id="forms" aria-labelledby="forms-h2" className="scroll-mt-20">
            <h2 id="forms-h2" className="font-display text-heading text-ink">
                Forms
            </h2>

            {/* Register a pet — Play vs Work side by side */}
            <div className="mt-10">
                <h3 className="font-display text-title text-ink">
                    Register a pet
                </h3>
                <p className="mt-1 text-caption text-ink-muted">
                    Submit with empty fields to see validation errors.
                </p>

                <div className="mt-6 grid max-w-2xl grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
                    <div className="flex flex-col gap-3 rounded-lg p-4">
                        <span className="uppercase text-label text-ink-muted">
                            Play
                        </span>
                        <PetForm />
                    </div>

                    <ModeProvider
                        mode="work"
                        className="flex flex-col gap-3 rounded-lg bg-surface-sunken p-4"
                    >
                        <span className="uppercase text-label text-ink-muted">
                            Work mode
                        </span>
                        <PetForm />
                    </ModeProvider>
                </div>
            </div>

            {/* Standalone input states */}
            <div className="mt-14">
                <h3 className="font-display text-title text-ink">
                    Input states
                </h3>
                <div className="mt-6 flex flex-wrap items-start gap-6">
                    <div className="flex flex-col gap-2">
                        <span className="uppercase text-label text-ink-muted">
                            Default
                        </span>
                        <Field className="max-w-52">
                            <FieldLabel htmlFor="state-default">
                                Pet name
                            </FieldLabel>
                            <Input
                                id="state-default"
                                placeholder="e.g. Biscuit"
                            />
                        </Field>
                    </div>

                    <div className="flex flex-col gap-2">
                        <span className="uppercase text-label text-ink-muted">
                            Disabled
                        </span>
                        <Field className="max-w-52">
                            <FieldLabel htmlFor="state-disabled">
                                Pet name
                            </FieldLabel>
                            <Input
                                id="state-disabled"
                                placeholder="e.g. Biscuit"
                                disabled
                            />
                        </Field>
                    </div>

                    <div className="flex flex-col gap-2">
                        <span className="uppercase text-label text-ink-muted">
                            Invalid
                        </span>
                        <Field className="max-w-52">
                            <FieldLabel htmlFor="state-invalid">
                                Pet name
                            </FieldLabel>
                            <Input
                                id="state-invalid"
                                placeholder="e.g. Biscuit"
                                aria-invalid
                            />
                            <FieldError>
                                Name must be at least 2 characters.
                            </FieldError>
                        </Field>
                    </div>
                </div>
            </div>
        </section>
    );
}
