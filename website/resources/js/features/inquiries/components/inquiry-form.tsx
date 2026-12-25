import { useForm } from '@inertiajs/react';
import {
    Button,
    Group,
    NativeSelect,
    Stack,
    Text,
    Textarea,
    TextInput,
    Title,
} from '@mantine/core';
import { ArrowRight } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { PublicContactActions } from '@/layouts/public-contact-actions';
import { store as inquiriesStore } from '@/routes/inquiries';
import styles from './inquiry-form.module.css';

type InquiryFormProps = {
    listing?: { slug: string; title: string };
    initialTopic?: string;
};

const topicOptions = [
    { value: '', label: 'Kies een onderwerp', disabled: true },
    { value: 'bezichtiging', label: 'Bezichtiging' },
    { value: 'zoekwensen', label: 'Zoekwensen' },
    { value: 'wonen', label: 'Wonen' },
    { value: 'bedrijfsmatig', label: 'Bedrijfsruimte' },
    { value: 'agrarisch', label: 'Agrarische objecten of grond' },
    { value: 'advies', label: 'Advies of taxatie' },
    { value: 'beheer', label: 'Beheer van een pand' },
    { value: 'belegging', label: 'Beleggingspanden' },
    { value: 'overig', label: 'Iets anders' },
];
const initialFields = {
    topic: '',
    name: '',
    email: '',
    message: '',
    phone: '',
};
const steps = ['Uw vraag', 'Uw gegevens', 'Controleren'] as const;
const fieldClassNames = { input: styles.input, label: styles.label };
const submissionError =
    'De verzending kon niet worden bevestigd. Probeer het opnieuw.';

export function InquiryForm({
    listing,
    initialTopic = listing ? 'bezichtiging' : '',
}: InquiryFormProps) {
    const defaults = {
        ...initialFields,
        topic: topicOptions.some(({ value }) => value === initialTopic)
            ? initialTopic
            : '',
    };
    const form = useForm({
        ...defaults,
        listing_slug: listing?.slug ?? null,
        submission_id: '',
    });
    const submissionId = useRef<string | null>(null);
    const heading = useRef<HTMLHeadingElement>(null);
    const focusHeading = useRef(false);
    const [step, setStep] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [failed, setFailed] = useState(false);
    const topicLabel = topicOptions.find(
        ({ value }) => value === form.data.topic,
    )?.label;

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
                form.setDefaults(defaults);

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
                if (errors.topic || errors.message) {
                    goToStep(0);
                } else if (errors.name || errors.email || errors.phone) {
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
        <section
            id="aanvraag"
            className={styles.form}
            aria-labelledby="aanvraag-title"
            tabIndex={-1}
        >
            <div className={styles.intro}>
                <Title id="aanvraag-title" order={2} className={styles.title}>
                    {listing ? 'Interesse in dit pand?' : 'Doe een aanvraag'}
                </Title>
                <Text>
                    {listing
                        ? 'Vraag een bezichtiging aan of stel uw vraag over deze advertentie.'
                        : 'Vraag om een bezichtiging, advies of hulp bij uw zoektocht. U kunt uw aanvraag nakijken voordat u deze verstuurt.'}
                </Text>
                {!listing && (
                    <Stack gap="xs" className={styles.contact}>
                        <Title order={3} size="h5">
                            Liever direct overleggen?
                        </Title>
                        <PublicContactActions />
                    </Stack>
                )}
            </div>
            <div className={styles.panel}>
                {submitted ? (
                    <Stack gap="sm" align="flex-start">
                        <Title
                            ref={heading}
                            order={3}
                            className={styles.stepTitle}
                            tabIndex={-1}
                        >
                            Bedankt. Uw aanvraag is ontvangen.
                        </Title>
                        <Button
                            variant="outline"
                            className={styles.secondary}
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
                                        data-completed={
                                            index < step || undefined
                                        }
                                    >
                                        <span
                                            className={styles.stepNumber}
                                            aria-hidden="true"
                                        >
                                            {index < step ? '✓' : index + 1}
                                        </span>
                                        {label}
                                    </li>
                                ))}
                            </ol>
                            {listing && (
                                <Text className={styles.subject}>
                                    Aanvraag over{' '}
                                    <strong>{listing.title}</strong>
                                </Text>
                            )}
                            <Stack
                                key={step}
                                gap="sm"
                                className={styles.formStep}
                            >
                                <Title
                                    ref={heading}
                                    order={3}
                                    className={styles.stepTitle}
                                    tabIndex={-1}
                                >
                                    {steps[step]}
                                </Title>
                                {step < 2 && (
                                    <Text className={styles.hint}>
                                        Velden met * zijn verplicht.
                                    </Text>
                                )}
                                {step === 0 && (
                                    <>
                                        <NativeSelect
                                            name="topic"
                                            label="Waar gaat uw vraag over?"
                                            classNames={fieldClassNames}
                                            data={topicOptions}
                                            required
                                            value={form.data.topic}
                                            error={form.errors.topic}
                                            onChange={(event) =>
                                                updateField(
                                                    'topic',
                                                    event.currentTarget.value,
                                                )
                                            }
                                        />
                                        <Textarea
                                            name="message"
                                            label="Uw bericht"
                                            classNames={fieldClassNames}
                                            required
                                            maxLength={3000}
                                            rows={4}
                                            value={form.data.message}
                                            error={form.errors.message}
                                            onChange={(event) =>
                                                updateField(
                                                    'message',
                                                    event.currentTarget.value,
                                                )
                                            }
                                        />
                                    </>
                                )}
                                {step === 1 && (
                                    <div className={styles.contactFields}>
                                        <TextInput
                                            name="name"
                                            label="Naam"
                                            className={styles.fullWidth}
                                            classNames={fieldClassNames}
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
                                            classNames={fieldClassNames}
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
                                        <TextInput
                                            name="phone"
                                            type="tel"
                                            label="Telefoonnummer (optioneel)"
                                            classNames={fieldClassNames}
                                            autoComplete="tel"
                                            maxLength={40}
                                            value={form.data.phone}
                                            error={form.errors.phone}
                                            onChange={(event) =>
                                                updateField(
                                                    'phone',
                                                    event.currentTarget.value,
                                                )
                                            }
                                        />
                                    </div>
                                )}
                                {step === 2 && (
                                    <dl className={styles.review}>
                                        <dt>Onderwerp</dt>
                                        <dd>{topicLabel}</dd>
                                        <dt>Bericht</dt>
                                        <dd>{form.data.message}</dd>
                                        <dt>Naam</dt>
                                        <dd>{form.data.name}</dd>
                                        <dt>E-mailadres</dt>
                                        <dd>{form.data.email}</dd>
                                        {form.data.phone.trim() && (
                                            <>
                                                <dt>Telefoonnummer</dt>
                                                <dd>{form.data.phone}</dd>
                                            </>
                                        )}
                                    </dl>
                                )}
                            </Stack>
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
                                        className={styles.secondary}
                                        disabled={form.processing}
                                        onClick={() => goToStep(step - 1)}
                                    >
                                        Vorige stap
                                    </Button>
                                )}
                                <Button
                                    type="submit"
                                    loading={form.processing}
                                    className={styles.primary}
                                    rightSection={
                                        <ArrowRight
                                            size={16}
                                            aria-hidden="true"
                                        />
                                    }
                                >
                                    {step === 2
                                        ? 'Aanvraag versturen'
                                        : 'Volgende stap'}
                                </Button>
                            </Group>
                        </Stack>
                    </form>
                )}
            </div>
        </section>
    );
}
