"use client";

import { useState } from "react";
import EventCard from "../components/EventCard";
import { categories, events } from "../data";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All" ? events : events.filter((e) => e.category === selected);

  return (
    <div>
      <h1 className="text-3xl font-bold">Events</h1>

      <div className="my-6 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelected(category)}
            aria-pressed={selected === category}
            className={
              selected === category
                ? "cursor-pointer rounded-full border border-blue-600 bg-blue-600 px-4 py-2 text-sm text-white"
                : "cursor-pointer rounded-full border border-blue-600 px-4 py-2 text-sm text-blue-600 hover:bg-blue-50"
            }
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
