"use client";

import { FormEvent, useCallback, useMemo, useState } from "react";

import {
  createHungerEvent,
  createMealEvent,
  fetchTimeline,
  TimelineItem,
} from "@/lib/api";

const quickFeelings = ["Hungry", "Craving", "Just want to eat"];

type TrackerClientProps = {
  initialTimeline: TimelineItem[];
  initialError: string | null;
};

function displayDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(value));
}

export default function TrackerClient({
  initialTimeline,
  initialError,
}: TrackerClientProps) {
  const [timeline, setTimeline] = useState<TimelineItem[]>(initialTimeline);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(initialError);

  const [hungerFeeling, setHungerFeeling] = useState("");
  const [hungerNote, setHungerNote] = useState("");

  const [foodName, setFoodName] = useState("");
  const [quantityText, setQuantityText] = useState("");
  const [mealNote, setMealNote] = useState("");

  const [saving, setSaving] = useState(false);

  const timelineEmpty = useMemo(() => timeline.length === 0, [timeline.length]);

  const loadTimeline = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await fetchTimeline();
      setTimeline(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }, []);

  async function onQuickFeeling(feeling: string) {
    setSaving(true);
    setError(null);
    try {
      await createHungerEvent({ feeling });
      setHungerFeeling("");
      setHungerNote("");
      await loadTimeline();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setSaving(false);
    }
  }

  async function onHungerSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hungerFeeling.trim()) {
      setError("Please add a feeling before saving.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await createHungerEvent({
        feeling: hungerFeeling,
        note: hungerNote || undefined,
      });
      setHungerFeeling("");
      setHungerNote("");
      await loadTimeline();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setSaving(false);
    }
  }

  async function onMealSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!foodName.trim() || !quantityText.trim()) {
      setError("Add both food and quantity.");
      return;
    }

    setSaving(true);
    setError(null);
    try {
      await createMealEvent({
        food_name: foodName,
        quantity_text: quantityText,
        note: mealNote || undefined,
      });
      setFoodName("");
      setQuantityText("");
      setMealNote("");
      await loadTimeline();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-28 pt-6 sm:px-6">
      <section className="animate-rise rounded-3xl border border-black/10 bg-white/80 p-5 shadow-[0_20px_70px_-35px_rgba(0,0,0,0.5)] backdrop-blur">
        <p className="text-xs uppercase tracking-[0.2em] text-black/60">Hunger Tracker</p>
        <h1 className="mt-2 text-3xl font-semibold leading-tight">Eat with intent</h1>
        <p className="mt-2 text-sm text-black/70">
          Log hunger and meals in a few taps.
        </p>
      </section>

      <section className="mt-4 animate-rise-delayed rounded-3xl border border-black/10 bg-white/85 p-4 backdrop-blur">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-black/70">
          Quick hunger
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-2">
          {quickFeelings.map((feeling) => (
            <button
              key={feeling}
              type="button"
              onClick={() => void onQuickFeeling(feeling)}
              disabled={saving}
              className="rounded-2xl bg-black px-4 py-3 text-left text-sm font-medium text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {feeling}
            </button>
          ))}
        </div>
      </section>

      <section className="mt-4 animate-rise-delayed-2 rounded-3xl border border-black/10 bg-white/85 p-4 backdrop-blur">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-black/70">
          Custom hunger log
        </h2>
        <form className="mt-3 grid gap-2" onSubmit={onHungerSubmit}>
          <input
            value={hungerFeeling}
            onChange={(event) => setHungerFeeling(event.target.value)}
            placeholder="How do you feel?"
            className="rounded-xl border border-black/15 bg-white px-3 py-2 text-sm outline-none ring-0 placeholder:text-black/40 focus:border-black/40"
          />
          <textarea
            value={hungerNote}
            onChange={(event) => setHungerNote(event.target.value)}
            placeholder="Optional note"
            rows={2}
            className="rounded-xl border border-black/15 bg-white px-3 py-2 text-sm outline-none placeholder:text-black/40 focus:border-black/40"
          />
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#ef7d57] px-4 py-2 text-sm font-semibold text-black transition hover:bg-[#eb6b40] disabled:opacity-60"
          >
            Save hunger event
          </button>
        </form>
      </section>

      <section className="mt-4 rounded-3xl border border-black/10 bg-white/90 p-4">
        <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-black/70">
          Meal log
        </h2>
        <form className="mt-3 grid gap-2" onSubmit={onMealSubmit}>
          <input
            value={foodName}
            onChange={(event) => setFoodName(event.target.value)}
            placeholder="Food"
            className="rounded-xl border border-black/15 bg-white px-3 py-2 text-sm outline-none placeholder:text-black/40 focus:border-black/40"
          />
          <input
            value={quantityText}
            onChange={(event) => setQuantityText(event.target.value)}
            placeholder="Quantity (e.g. 1 bowl)"
            className="rounded-xl border border-black/15 bg-white px-3 py-2 text-sm outline-none placeholder:text-black/40 focus:border-black/40"
          />
          <textarea
            value={mealNote}
            onChange={(event) => setMealNote(event.target.value)}
            placeholder="Optional note"
            rows={2}
            className="rounded-xl border border-black/15 bg-white px-3 py-2 text-sm outline-none placeholder:text-black/40 focus:border-black/40"
          />
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-[#87b37a] px-4 py-2 text-sm font-semibold text-black transition hover:bg-[#77a66a] disabled:opacity-60"
          >
            Save meal
          </button>
        </form>
      </section>

      <section className="mt-4 rounded-3xl border border-black/10 bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-black/70">Timeline</h2>
          <button
            type="button"
            className="text-xs font-medium text-black/70 underline"
            onClick={() => void loadTimeline()}
          >
            Refresh
          </button>
        </div>

        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        {loading ? <p className="text-sm text-black/60">Loading timeline...</p> : null}
        {!loading && timelineEmpty ? (
          <p className="text-sm text-black/60">No entries yet.</p>
        ) : null}

        <div className="grid gap-2">
          {timeline.map((item) => (
            <article key={`${item.type}-${item.id}`} className="rounded-xl border border-black/10 p-3">
              <p className="text-xs uppercase tracking-[0.14em] text-black/45">{item.type}</p>
              <p className="mt-1 text-sm font-semibold">{item.title}</p>
              {item.detail ? <p className="mt-1 text-sm text-black/70">{item.detail}</p> : null}
              <p className="mt-2 text-xs text-black/50">{displayDate(item.happened_at)}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
