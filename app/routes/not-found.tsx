import { PageMessage } from "../shared/ui/page-message";

export function meta() {
  return [{ title: "Pagina niet gevonden | Mike Janssen" }];
}

export default function NotFound() {
  return <PageMessage title="Pagina niet gevonden" description="Deze pagina bestaat niet of is verplaatst." />;
}
