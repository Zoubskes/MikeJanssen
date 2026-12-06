import { useEffect, useState } from "react";
import { useLocation, useNavigation } from "react-router";
import styles from "./route-progress.module.css";

function LoadingIndicator() {
  return <div className={styles.notice} data-route-progress role="status"><span className={styles.spinner} aria-hidden="true" />Pagina laden…</div>;
}

export function RouteProgress() {
  const { state } = useNavigation();
  const { pathname, search } = useLocation();
  const [feedbackVisible, setFeedbackVisible] = useState(true);

  useEffect(() => {
    setFeedbackVisible(true);
    if (state !== "idle") return;
    const timer = window.setTimeout(() => setFeedbackVisible(false), 420);
    return () => window.clearTimeout(timer);
  }, [pathname, search, state]);

  return feedbackVisible || state !== "idle" ? <LoadingIndicator /> : null;
}
