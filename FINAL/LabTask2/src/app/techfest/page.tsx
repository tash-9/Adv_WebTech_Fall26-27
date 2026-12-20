import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

const stats = [
  { label: "Events", value: "6" },
  { label: "Total Seats", value: "560" },
  { label: "Days", value: "4" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-10 text-white">
        <h1 className="text-4xl font-bold md:text-5xl">AIUB Tech Fest 2026</h1>
        <p className="mt-3 max-w-xl text-sky-100">
          Four days of coding, workshops and project showcases. Pick your
          events and reserve a seat.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-sky-100"
        >
          Register now
        </Link>
      </section>

      {/* Stats */}
      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border bg-white p-6 text-center shadow"
          >
            <p className="text-3xl font-bold text-blue-600">{s.value}</p>
            <p className="mt-1 text-gray-600">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Featured */}
      <section className="mt-10">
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
