import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { callLink, contactAddress, contactEmail, mobileLabel, mobileLink, phoneLabel } from "./contact-settings";
import { MailIcon, PhoneIcon } from "../ui/contact-icons";
import { VastgoedNedMembership } from "../ui/vastgoedned-membership";
import styles from "./site-layout.module.css";

export function ContactActions({ subject }: { subject?: string }) {
  const emailLink = `mailto:${contactEmail}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
  return (
    <div className={styles.actions}>
      <a className="button button-outline" href={emailLink}><MailIcon /> Mail ons</a>
      <a className="button button-primary" href={callLink}><PhoneIcon /> Bel ons</a>
    </div>
  );
}

function Logo() {
  return (
    <Link to="/" className={styles.logo} aria-label="Mike Janssen, naar home">
      <img src="/images/mike-janssen.svg" alt="Mike Janssen – Beheer, Taxatie en Beleggingspanden" width="284" height="74" />
    </Link>
  );
}

export function SiteHeader() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const syncHeader = () => setScrolled(window.scrollY > 0);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
    return () => window.removeEventListener("scroll", syncHeader);
  }, []);

  return (
    <header className={styles.header} data-surface={overHero ? "hero" : "solid"}>
      <div className={`container ${styles.bar}`}>
        <Logo />
        <nav className={styles.nav} aria-label="Hoofdnavigatie">
          <NavLink className={styles.navLink} to="/aanbod">
            <span className={styles.desktopLabel}>Bekijk aanbod <span aria-hidden="true">↗</span></span>
            <span className={styles.mobileLabel}>Aanbod</span>
          </NavLink>
        </nav>
        <ContactActions />
      </div>
    </header>
  );
}

export function SiteFooter({ categoryLinks }: { categoryLinks: { href: string; label: string }[] }) {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <div className={styles.logoTile}><Logo /></div>
          <p>Uw makelaar voor woningen, bedrijfsruimten en agrarische objecten.</p>
        </div>
        <nav className={styles.footerLinks} aria-label="Aanbod in de voettekst">
          <h2>Aanbod</h2>
          <ul>
            <li><Link to="/aanbod">Bekijk volledig aanbod</Link></li>
            {categoryLinks.map(({ href, label }) => <li key={href}><Link to={href}>{label}</Link></li>)}
          </ul>
        </nav>
        <nav className={styles.footerLinks} aria-label="Dienstverlening in de voettekst">
          <h2>Dienstverlening</h2>
          <ul>
            <li><Link to="/#diensten">Onze dienstverlening</Link></li>
            <li><Link to="/#aanvraag-uitleg">Hoe werkt het?</Link></li>
          </ul>
        </nav>
        <div className={styles.footerLinks}>
          <h2>Contact</h2>
          <address className={styles.contactAddress}>
            {contactAddress.street}<br />
            {contactAddress.locality}
          </address>
          <ul>
            <li><a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
            <li>Telefoon <a href={callLink}>{phoneLabel}</a></li>
            <li>Mobiel <a href={mobileLink}>{mobileLabel}</a></li>
          </ul>
          <VastgoedNedMembership className={styles.membership} />
        </div>
      </div>
      <div className={`container ${styles.footerBottom}`}><span>© Mike Janssen</span><span>Ontwikkeld door <strong>ZDMarketing</strong></span></div>
    </footer>
  );
}
