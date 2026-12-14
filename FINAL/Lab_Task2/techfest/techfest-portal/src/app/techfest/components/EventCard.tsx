import Link from "next/link";
import { events } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type EventCardProps = {
  event: (typeof events)[number];
};

export default function EventCard({ event }: EventCardProps) {
  const isFull = event.booked >= event.seats;

  return (
    <article className="flex flex-col rounded-xl border bg-white p-5 shadow transition-shadow hover:shadow-xl">
      <div>
        <CategoryBadge category={event.category} />
      </div>
      <h3 className="mt-3 text-lg font-semibold">{event.title}</h3>
      <p className="mt-1 text-sm text-slate-500">Date: {event.date}</p>
      <p className="mb-4 text-sm text-slate-500">Venue: {event.venue}</p>

      <div className="mt-auto">
        <SeatsBar booked={event.booked} seats={event.seats} />

        {isFull ? (
          <button
            type="button"
            disabled
            className="mt-4 w-full rounded-lg py-2 font-medium text-white disabled:cursor-not-allowed disabled:bg-gray-300"
          >
            Sold out
          </button>
        ) : (
          <Link
            href="/techfest/register"
            className="mt-4 block w-full rounded-lg bg-blue-600 py-2 text-center font-medium text-white hover:bg-blue-700"
          >
            Book
          </Link>
        )}
      </div>
    </article>
  );
}
