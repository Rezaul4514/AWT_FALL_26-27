import Link from "next/link";
import EventCard from "./components/EventCard";
import { events } from "./data";

export default function HomePage() {
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  const stats = [
    { label: "Events", value: events.length },
    { label: "Total seats", value: totalSeats },
    { label: "Seats booked", value: totalBooked },
  ];

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white">
        <h1 className="text-4xl font-extrabold md:text-5xl">AIUB Tech Fest 2026</h1>
        <p className="mt-4 max-w-xl text-sky-100">
          Code, build and showcase your ideas. Join hackathons, workshops and
          project exhibitions on campus.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-sky-100"
        >
          Register now
        </Link>
      </section>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-white p-6 text-center shadow-sm">
            <p className="text-3xl font-bold text-indigo-700">{stat.value}</p>
            <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Featured events</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
