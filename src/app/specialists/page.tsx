import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { SPECIALISTS_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function SpecialistsPage() {
  await requireServerAuth("/specialists");

  return <WikiPlayerGuide guide={SPECIALISTS_GUIDE} />;
}
