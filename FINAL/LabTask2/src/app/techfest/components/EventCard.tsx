import Link from "next/link";
import { events } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type EventType = (typeof events)[number];

export default function EventCard({ event }: { event: EventType }) {
  const isFull = event.booked >= event.seats;

  return (
    <div className="flex flex-col rounded-xl border bg-white p-5 shadow transition-shadow hover:shadow-xl">
      <div className="mb-3">
        <CategoryBadge category={event.category} />
      </div>
      <h3 className="text-lg font-bold">{event.title}</h3>
      <p className="mt-1 text-sm text-gray-600">📅 {event.date}</p>
      <p className="text-sm text-gray-600">📍 {event.venue}</p>

      <div className="mt-4">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      {isFull ? (
        <button
          disabled
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white disabled:cursor-not-allowed disabled:bg-gray-300"
        >
          Sold out
        </button>
      ) : (
        <Link
          href="/techfest/register"
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-center font-semibold text-white hover:bg-blue-700"
        >
          Book
        </Link>
      )}
    </div>
  );
}
