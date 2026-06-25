import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { RAIDS_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function RaidsPage() {
  await requireServerAuth("/raids");

  return <WikiPlayerGuide guide={RAIDS_GUIDE} />;
}
