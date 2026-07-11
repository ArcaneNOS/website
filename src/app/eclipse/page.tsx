import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/eclipse");

import { WikiEventGuidePage } from "@/components/wiki/wiki-event-guide";
import { WIKI_EVENTS } from "@/data/wiki-live-content";

export default async function EclipsePage() {
  return <WikiEventGuidePage event={WIKI_EVENTS[0]} />;
}
