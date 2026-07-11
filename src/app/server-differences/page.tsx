import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/server-differences");

import { WikiPlayerGuide } from "@/components/wiki/wiki-player-guide";
import { SERVER_DIFFERENCES_GUIDE } from "@/data/player-guide-pages";

export default async function ServerDifferencesPage() {
  return <WikiPlayerGuide guide={SERVER_DIFFERENCES_GUIDE} />;
}
