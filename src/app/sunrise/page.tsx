import { WikiEventGuidePage } from "@/components/wiki/wiki-event-guide";
import { WIKI_EVENTS } from "@/data/wiki-live-content";

export default async function SunrisePage() {
  return <WikiEventGuidePage event={WIKI_EVENTS[1]} />;
}
