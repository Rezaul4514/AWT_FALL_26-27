"use client";

import { useState } from "react";
import { events } from "../data";

const emptyForm = { name: "", studentId: "", email: "", event: "" };

type FormData = typeof emptyForm;
type FormErrors = Partial<FormData>;

const textFields: {
  name: "name" | "studentId" | "email";
  label: string;
  type: string;
  placeholder: string;
}[] = [
  { name: "name", label: "Full name", type: "text", placeholder: "Your name" },
  { name: "studentId", label: "Student ID", type: "text", placeholder: "22-12345-1" },
  { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
];

const normalInput =
  "mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500";
const errorInput =
  "mt-1 w-full rounded-lg border border-red-500 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500";

export default function RegisterPage() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [success, setSuccess] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setSuccess("");
  };

  const validate = (): FormErrors => {
    const newErrors: FormErrors = {};
    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.studentId.trim()) newErrors.studentId = "Student ID is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      newErrors.email = "Enter a valid email address";
    if (!form.event) newErrors.event = "Please select an event";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setSuccess("");
      return;
    }

    setSuccess(`${form.name.trim()}, you are registered for ${form.event}.`);
    setForm(emptyForm);
  };

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-6 shadow-lg md:p-8">
      <h1 className="mb-6 text-center text-2xl font-bold">Register for an event</h1>

      {success && (
        <div role="status" className="mb-5 rounded-lg border border-green-200 bg-green-50 p-4 text-green-800">
          <p className="font-semibold">Registration successful</p>
          <p className="text-sm">{success}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {textFields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="text-sm font-medium">
              {field.label}
            </label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={handleChange}
              className={errors[field.name] ? errorInput : normalInput}
            />
            {errors[field.name] && (
              <p className="mt-1 text-sm text-red-600">{errors[field.name]}</p>
            )}
          </div>
        ))}

        <div>
          <label htmlFor="event" className="text-sm font-medium">
            Event
          </label>
          <select
            id="event"
            name="event"
            value={form.event}
            onChange={handleChange}
            className={errors.event ? errorInput : normalInput}
          >
            <option value="">Select an event</option>
            {events.map((event) => (
              <option key={event.id} value={event.title} disabled={event.booked >= event.seats}>
                {event.title}
                {event.booked >= event.seats ? " (Sold out)" : ""}
              </option>
            ))}
          </select>
          {errors.event && <p className="mt-1 text-sm text-red-600">{errors.event}</p>}
        </div>

        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-blue-600 py-2.5 font-medium text-white hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}
