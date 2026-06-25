import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { SERVER_DIFFERENCES_GUIDE } from "@/data/player-guide-pages";
import { requireServerAuth } from "@/lib/require-server-auth";

export default async function ServerDifferencesPage() {
  await requireServerAuth("/server-differences");

  return <WikiPlayerGuide guide={SERVER_DIFFERENCES_GUIDE} />;
}
