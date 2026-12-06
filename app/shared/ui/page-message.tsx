import { Link } from "react-router";

export function PageMessage({ title, description, retry }: {
  title: string;
  description: string;
  retry?: boolean;
}) {
  return (
    <section className="container section page-message">
      <h1>{title}</h1>
      <p>{description}</p>
      {retry
        ? <button className="button button-primary" type="button" onClick={() => window.location.reload()}>Probeer opnieuw</button>
        : <Link className="button button-primary" to="/aanbod">Bekijk het aanbod</Link>}
    </section>
  );
}
