const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

type HungerCreate = {
  feeling: string;
  note?: string;
};

type MealCreate = {
  food_name: string;
  quantity_text: string;
  note?: string;
};

export type TimelineItem = {
  type: "hunger" | "meal";
  id: number;
  happened_at: string;
  title: string;
  detail: string | null;
};

export async function fetchTimeline(): Promise<TimelineItem[]> {
  const response = await fetch(`${API_BASE_URL}/timeline?limit=100`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to load timeline");
  }

  const payload = (await response.json()) as { items: TimelineItem[] };
  return payload.items;
}

export async function createHungerEvent(body: HungerCreate): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/hunger-events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to save hunger event");
  }
}

export async function createMealEvent(body: MealCreate): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/meal-events`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error("Failed to save meal event");
  }
}
