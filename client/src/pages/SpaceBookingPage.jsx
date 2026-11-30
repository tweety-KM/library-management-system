import { useState } from "react";

const SPACES = [
  { id: "1", label: "Room A (4 seats)" },
  { id: "2", label: "Room B (8 seats)" },
  { id: "3", label: "Quiet Study Pod (1 seat)" },
];

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    spaceId: "",
    date: "",
    startTime: "",
    endTime: "",
  });
  const [message, setMessage] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.endTime <= form.startTime) {
      setMessage({ type: "error", text: "End time must be after start time." });
      return;
    }
    // Next week: POST this to the bookings endpoint
    console.log("Booking request:", form);
    setMessage({ type: "ok", text: "Booking request ready to send (backend connects next week)." });
  };

  return (
    <main className="mx-auto max-w-md space-y-4 p-6">
      <h1 className="text-2xl font-bold">Book a Study Space</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <select
          className="w-full rounded border px-3 py-2"
          name="spaceId"
          value={form.spaceId}
          onChange={handleChange}
          required
        >
          <option value="">Select a study space</option>
          {SPACES.map((s) => (
            <option key={s.id} value={s.id}>
              {s.label}
            </option>
          ))}
        </select>
        <input
          className="w-full rounded border px-3 py-2"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <div className="flex gap-3">
          <input
            className="w-full rounded border px-3 py-2"
            type="time"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            required
          />
          <input
            className="w-full rounded border px-3 py-2"
            type="time"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            required
          />
        </div>
        {message && (
          <p className={message.type === "error" ? "text-red-600" : "text-green-700"}>
            {message.text}
          </p>
        )}
        <button
          type="submit"
          className="w-full rounded bg-black px-3 py-2 text-white"
        >
          Request Booking
        </button>
      </form>
    </main>
  );
}