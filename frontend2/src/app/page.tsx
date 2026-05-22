import TrackerClient from "./tracker-client";
import { fetchTimeline, TimelineItem } from "@/lib/api";

export default async function Home() {
  let initialTimeline: TimelineItem[] = [];
  let initialError: string | null = null;

  try {
    initialTimeline = await fetchTimeline();
  } catch {
    initialError = "Could not load timeline.";
  }

  return <TrackerClient initialTimeline={initialTimeline} initialError={initialError} />;
}
