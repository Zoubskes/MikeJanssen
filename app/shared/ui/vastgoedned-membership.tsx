import styles from "./vastgoedned-membership.module.css";

export function VastgoedNedMembership({ className }: { className?: string }) {
  return (
    <div className={className ? `${styles.membership} ${className}` : styles.membership}>
      <img src="/images/vastgoedned.png" alt="" width="76" height="76" loading="lazy" />
      <span>Lid van Vastgoed Nederland</span>
    </div>
  );
}
