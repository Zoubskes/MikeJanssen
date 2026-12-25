import { useForm } from '@inertiajs/react';
import {
    Button,
    Group,
    Stack,
    Text,
    Textarea,
    TextInput,
    Title,
} from '@mantine/core';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { store as inquiriesStore } from '@/routes/inquiries';
import styles from './listing-inquiry-form.module.css';

type ListingInquiryFormProps = {
    listingSlug: string;
    listingTitle: string;
};

const initialFields = { name: '', email: '', message: '' };
const steps = ['Uw vraag', 'Uw gegevens', 'Controleren'] as const;
const submissionError =
    'De verzending kon niet worden bevestigd. Probeer het opnieuw.';

export function ListingInquiryForm({
    listingSlug,
    listingTitle,
}: ListingInquiryFormProps) {
    const form = useForm({
        ...initialFields,
        listing_slug: listingSlug,
        submission_id: '',
    });
    const submissionId = useRef<string | null>(null);
    const heading = useRef<HTMLHeadingElement>(null);
    const focusHeading = useRef(false);
    const [step, setStep] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        if (focusHeading.current) {
            heading.current?.focus();
            focusHeading.current = false;
        }
    }, [step, submitted]);

    function goToStep(nextStep: number) {
        focusHeading.current = true;
        setStep(nextStep);
        setFailed(false);
    }

    function updateField(field: keyof typeof initialFields, value: string) {
        submissionId.current = null;
        form.setData(field, value);
        form.clearErrors(field);
        setSubmitted(false);
        setFailed(false);
    }

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (form.processing) {
            return;
        }

        if (step < steps.length - 1) {
            goToStep(step + 1);
            return;
        }

        const id = (submissionId.current ??= window.crypto.randomUUID());

        setFailed(false);
        form.transform((data) => ({ ...data, submission_id: id }));
        form.post(inquiriesStore.url(), {
            preserveScroll: true,
            onSuccess: ({ flash }) => {
                form.setDefaults(initialFields);

                if (flash.inquirySubmitted !== true) {
                    setFailed(true);
                    return;
                }

                submissionId.current = null;
                form.resetAndClearErrors();
                focusHeading.current = true;
                setSubmitted(true);
            },
            onError: (errors) => {
                if (errors.message) {
                    goToStep(0);
                } else if (errors.name || errors.email) {
                    goToStep(1);
                }
            },
            onNetworkError: () => {
                setFailed(true);
                return false;
            },
            onHttpException: () => {
                setFailed(true);
                return false;
            },
        });
    }

    return (
        <section id="aanvraag" aria-labelledby="aanvraag-title" tabIndex={-1}>
            <Stack gap="sm">
                <Title id="aanvraag-title" order={2}>
                    Doe een aanvraag
                </Title>
                <Text>Uw aanvraag gaat over {listingTitle}.</Text>
                {submitted ? (
                    <Stack gap="sm" align="flex-start">
                        <Title ref={heading} order={3} size="h4" tabIndex={-1}>
                            Bedankt. Uw aanvraag is ontvangen.
                        </Title>
                        <Button
                            variant="outline"
                            type="button"
                            onClick={() => {
                                goToStep(0);
                                setSubmitted(false);
                            }}
                        >
                            Nieuwe aanvraag
                        </Button>
                    </Stack>
                ) : (
                    <form
                        method="post"
                        action={inquiriesStore.url()}
                        onSubmit={submit}
                        aria-labelledby="aanvraag-title"
                    >
                        <Stack gap="sm">
                            <ol
                                className={styles.progress}
                                role="list"
                                aria-label="Voortgang aanvraag"
                            >
                                {steps.map((label, index) => (
                                    <li
                                        key={label}
                                        aria-current={
                                            index === step ? 'step' : undefined
                                        }
                                    >
                                        {index + 1}. {label}
                                    </li>
                                ))}
                            </ol>
                            <Title
                                ref={heading}
                                order={3}
                                size="h4"
                                tabIndex={-1}
                            >
                                {steps[step]}
                            </Title>
                            {step === 0 && (
                                <Textarea
                                    name="message"
                                    label="Bericht"
                                    required
                                    maxLength={3000}
                                    minRows={4}
                                    value={form.data.message}
                                    error={form.errors.message}
                                    onChange={(event) =>
                                        updateField(
                                            'message',
                                            event.currentTarget.value,
                                        )
                                    }
                                />
                            )}
                            {step === 1 && (
                                <>
                                    <TextInput
                                        name="name"
                                        label="Naam"
                                        autoComplete="name"
                                        required
                                        maxLength={120}
                                        value={form.data.name}
                                        error={form.errors.name}
                                        onChange={(event) =>
                                            updateField(
                                                'name',
                                                event.currentTarget.value,
                                            )
                                        }
                                    />
                                    <TextInput
                                        name="email"
                                        type="email"
                                        label="E-mailadres"
                                        autoComplete="email"
                                        required
                                        maxLength={254}
                                        value={form.data.email}
                                        error={form.errors.email}
                                        onChange={(event) =>
                                            updateField(
                                                'email',
                                                event.currentTarget.value,
                                            )
                                        }
                                    />
                                </>
                            )}
                            {step === 2 && (
                                <dl className={styles.review}>
                                    <dt>Bericht</dt>
                                    <dd>{form.data.message}</dd>
                                    <dt>Naam</dt>
                                    <dd>{form.data.name}</dd>
                                    <dt>E-mailadres</dt>
                                    <dd>{form.data.email}</dd>
                                </dl>
                            )}
                            {(failed ||
                                form.errors.submission_id ||
                                form.errors.listing_slug) && (
                                <Text c="red" role="alert">
                                    {form.errors.listing_slug ??
                                        submissionError}
                                </Text>
                            )}
                            <Group gap="sm">
                                {step > 0 && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        disabled={form.processing}
                                        onClick={() => goToStep(step - 1)}
                                    >
                                        Vorige stap
                                    </Button>
                                )}
                                <Button type="submit" loading={form.processing}>
                                    {step === 2
                                        ? 'Aanvraag versturen'
                                        : 'Volgende stap'}
                                </Button>
                            </Group>
                        </Stack>
                    </form>
                )}
            </Stack>
        </section>
    );
}
