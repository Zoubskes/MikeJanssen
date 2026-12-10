import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useSearchParams } from "react-router";
import { ScrollReveal } from "../../../shared/ui/scroll-reveal";
import { callLink, contactEmail, phoneLabel } from "../../../shared/layout/contact-settings";
import { MailIcon, PhoneIcon } from "../../../shared/ui/contact-icons";
import { ProcessTimeline } from "./process-timeline";
import styles from "./inquiry-section.module.css";

const topics = [
  { value: "bezichtiging", label: "Bezichtiging" },
  { value: "zoekwensen", label: "Zoekwensen" },
  { value: "wonen", label: "Wonen" },
  { value: "bedrijfsmatig", label: "Bedrijfsruimte" },
  { value: "agrarisch", label: "Agrarische objecten of grond" },
  { value: "advies", label: "Advies of taxatie" },
  { value: "beheer", label: "Beheer van een pand" },
  { value: "belegging", label: "Beleggingspanden" },
  { value: "overig", label: "Iets anders" },
];

const formSteps = ["Uw vraag", "Uw gegevens", "Controleren"];

interface ListingInquiryTarget {
  slug: string;
  title: string;
}

export function InquirySection() {
  const [search] = useSearchParams();
  const requestedTopic = search.get("onderwerp");
  const topic = topics.find(({ value }) => value === requestedTopic)?.value ?? "";

  return (
    <>
      <ProcessTimeline />
      <InquiryPanel initialTopic={topic} />
    </>
  );
}

export function InquiryPanel({ listing, initialTopic = "" }: {
  listing?: ListingInquiryTarget;
  initialTopic?: string;
}) {
  return (
    <section id="aanvraag" className={styles.anchor} aria-labelledby="aanvraag-titel">
      <ScrollReveal className={`container section ${styles.section}`}>
        <div>
          <h2 id="aanvraag-titel">{listing ? "Interesse in dit pand?" : "Doe een aanvraag"}</h2>
          <p>
            {listing
              ? "Vraag een bezichtiging aan of stel uw vraag over deze advertentie."
              : "Vraag om een bezichtiging, advies of hulp bij uw zoektocht. U kunt uw aanvraag nakijken voordat u deze afrondt."}
          </p>
          {!listing && (
            <aside className={styles.directContact}>
              <h3>Liever direct overleggen?</h3>
              <a className="button button-outline" href={callLink}><PhoneIcon /> Bel {phoneLabel}</a>
              <a className="button button-outline" href={`mailto:${contactEmail}`}>
                <MailIcon />
                <span className={styles.mailLabel}>
                  Mail Mike
                  <small>{contactEmail}</small>
                </span>
              </a>
            </aside>
          )}
        </div>
        <InquiryForm key={listing?.slug} listing={listing} initialTopic={listing ? "bezichtiging" : initialTopic} />
      </ScrollReveal>
    </section>
  );
}

function InquiryForm({ listing, initialTopic }: { listing?: ListingInquiryTarget; initialTopic: string }) {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState({
    topic: initialTopic, message: "", name: "", email: "", phone: "",
  });
  const heading = useRef<HTMLHeadingElement>(null);
  const focusStep = useRef(false);
  const topicLabel = topics.find(({ value }) => value === values.topic)?.label;
  const previousTopic = useRef(initialTopic);

  useEffect(() => {
    if (previousTopic.current === initialTopic) return;
    previousTopic.current = initialTopic;
    setValues((current) => ({ ...current, topic: initialTopic }));
    setStep(0);
    setSubmitted(false);
  }, [initialTopic]);

  useEffect(() => {
    if (focusStep.current) {
      heading.current?.focus();
      focusStep.current = false;
    }
  }, [step, submitted]);

  function update(field: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function goTo(next: number) {
    focusStep.current = true;
    setStep(next);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < formSteps.length - 1) {
      goTo(step + 1);
      return;
    }
    focusStep.current = true;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className={styles.form}>
        <div className={styles.confirmation} role="status" data-listing-slug={listing?.slug}>
          <h3 ref={heading} tabIndex={-1}>Aanvraag gecontroleerd</h3>
          <p>Het formulier is correct ingevuld. Er is geen bericht verzonden.</p>
        </div>
        <button className="button button-outline" type="button" onClick={() => {
          setSubmitted(false);
          goTo(0);
          setValues({ topic: initialTopic, message: "", name: "", email: "", phone: "" });
        }}>Nieuwe aanvraag</button>
      </div>
    );
  }

  return (
    <form method="post" className={styles.form} aria-label="Aanvraagformulier" aria-describedby="aanvraag-demo" data-listing-slug={listing?.slug} onSubmit={submit}>
      <ol className={styles.progress} aria-label="Voortgang aanvraag">
        {formSteps.map((label, index) => (
          <li key={label} aria-current={index === step ? "step" : undefined} data-completed={index < step}>
            <span aria-hidden="true">{index < step ? "✓" : index + 1}</span> {label}
          </li>
        ))}
      </ol>
      {listing && <p className={styles.subject}>Aanvraag over <strong>{listing.title}</strong></p>}
      <div className={styles.formStep} key={step}>
        <h3 ref={heading} tabIndex={-1}>{formSteps[step]}</h3>
        {step < 2 && <p className={styles.hint}>Velden met * zijn verplicht.</p>}
        {step === 0 && (
          <div className={styles.fields}>
            <label className={styles.fullWidth}>Waar gaat uw vraag over? *
              <select value={values.topic} onChange={(event) => update("topic", event.target.value)} required>
                <option value="" disabled>Kies een onderwerp</option>
                {topics.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <label className={styles.fullWidth}>Uw bericht *
              <textarea rows={4} required maxLength={2000} value={values.message} onChange={(event) => update("message", event.target.value)} />
            </label>
          </div>
        )}
        {step === 1 && (
          <div className={styles.fields}>
            <label className={styles.fullWidth}>Naam *
              <input autoComplete="name" required maxLength={100} value={values.name} onChange={(event) => update("name", event.target.value)} />
            </label>
            <label>E-mailadres *
              <input type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={(event) => update("email", event.target.value)} />
            </label>
            <label>Telefoonnummer
              <input type="tel" autoComplete="tel" maxLength={40} value={values.phone} onChange={(event) => update("phone", event.target.value)} />
            </label>
          </div>
        )}
        {step === 2 && (
          <dl className={styles.review}>
            <dt>Onderwerp</dt><dd>{topicLabel}</dd>
            <dt>Bericht</dt><dd className={styles.message}>{values.message}</dd>
            <dt>Naam</dt><dd>{values.name}</dd>
            <dt>E-mailadres</dt><dd>{values.email}</dd>
            {values.phone && <><dt>Telefoonnummer</dt><dd>{values.phone}</dd></>}
          </dl>
        )}
      </div>
      <p className={styles.demo} id="aanvraag-demo">Dit is een demo. Het formulier verstuurt of bewaart uw aanvraag niet.</p>
      <div className={styles.formActions}>
        {step > 0 && <button className="button button-outline" type="button" onClick={() => goTo(step - 1)}>Vorige stap</button>}
        <button className="button button-primary" type="submit">{step === 2 ? "Rond testaanvraag af" : "Volgende stap"} <span aria-hidden="true">→</span></button>
      </div>
    </form>
  );
}
