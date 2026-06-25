import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { PROGRESSION_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function ProgressionPage() {
  await requireServerAuth("/progression");

  return <WikiPlayerGuide guide={PROGRESSION_GUIDE} />;
}
