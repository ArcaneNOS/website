import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/eclipse");

import { WikiEventGuidePage } from "@/features/wiki/components/wiki-event-guide";
import { WIKI_EVENTS } from "@/features/wiki/data/wiki-live-content";

export default async function EclipsePage() {
  return <WikiEventGuidePage event={WIKI_EVENTS[0]} />;
}
