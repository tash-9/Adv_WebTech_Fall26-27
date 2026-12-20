"use client";

import { useState } from "react";
import { events } from "../data";

type Form = { name: string; email: string; studentId: string; eventId: string };
type Errors = Partial<Record<keyof Form, string>>;

const emptyForm: Form = { name: "", email: "", studentId: "", eventId: "" };

export default function RegisterPage() {
  const [form, setForm] = useState<Form>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [registeredEvent, setRegisteredEvent] = useState<string | null>(null);

  const handleChange = (field: keyof Form, value: string) => {
    setForm({ ...form, [field]: value });
    if (errors[field]) setErrors({ ...errors, [field]: undefined });
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email))
      e.email = "Enter a valid email address";
    if (!form.studentId.trim()) e.studentId = "Student ID is required";
    if (!form.eventId) e.eventId = "Please choose an event";
    return e;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const chosen = events.find((e) => e.id === Number(form.eventId));
    setRegisteredEvent(chosen ? chosen.title : null);
    setForm(emptyForm);
  };

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">
      <h1 className="mb-6 text-2xl font-bold">Register for an event</h1>

      {registeredEvent && (
        <div className="mb-6 rounded-xl bg-green-50 p-4 text-green-800">
          <p className="font-semibold">Registration successful!</p>
          <p className="text-sm">You are registered for {registeredEvent}.</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Full name</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Student ID</label>
          <input
            type="text"
            value={form.studentId}
            onChange={(e) => handleChange("studentId", e.target.value)}
            className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.studentId ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.studentId && (
            <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
          )}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Event</label>
          <select
            value={form.eventId}
            onChange={(e) => handleChange("eventId", e.target.value)}
            className={`w-full rounded-lg border bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.eventId ? "border-red-500" : "border-gray-300"
            }`}
          >
            <option value="">Select an event</option>
            {events.map((e) => (
              <option key={e.id} value={e.id} disabled={e.booked >= e.seats}>
                {e.title}
                {e.booked >= e.seats ? " (Sold out)" : ""}
              </option>
            ))}
          </select>
          {errors.eventId && (
            <p className="mt-1 text-sm text-red-600">{errors.eventId}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}
