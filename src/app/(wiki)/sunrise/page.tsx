import { getPageMetadata } from "@/lib/seo";

export const metadata = getPageMetadata("/sunrise");

import { WikiEventGuidePage } from "@/features/wiki/components/wiki-event-guide";
import { WIKI_EVENTS } from "@/features/wiki/data/wiki-live-content";

export default async function SunrisePage() {
  return <WikiEventGuidePage event={WIKI_EVENTS[1]} />;
}
