"use client";
import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, type Course } from "../data";
import CourseRow from "../components/CourseRow";
import RegisteredList from "../components/RegisteredList";

type Message = { text: string; ok: boolean };

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);=
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, c) => sum + c.credits, 0);

  function take(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    if (registered.some((c) => c.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, ok: false });
      return;
    }

    if (!course.prereq.every((p) => student.completed.includes(p))) {
      const missing = course.prereq.find((p) => !student.completed.includes(p));
      setMessage({ text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`, ok: false });
      return;
    }

    if (course.enrolled >= MAX_SEATS) {
      setMessage({ text: `${code} is FULL (${course.enrolled}/${MAX_SEATS}).`, ok: false });
      return;
    }

    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({ text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).`, ok: false });
      return;
    }

    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled + 1 } : c)));
    setRegistered([...registered, { ...course, enrolled: course.enrolled + 1 }]);
    setMessage({ text: `${code} registered successfully.`, ok: true });
  }

  function drop(code: string) {
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setRegistered(registered.filter((c) => c.code !== code));
    setMessage({ text: `${code} dropped. Seat returned.`, ok: true });
  }

  return (
    <div>
      <h1>Register</h1>
      <p className="muted">
        {student.name} ({student.id})
      </p>

      {message && <div className={`message ${message.ok ? "ok" : "error"}`}>{message.text}</div>}

      <RegisteredList courses={registered} totalCredits={totalCredits} onDrop={drop} />

      <h2>Offered courses</h2>
      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <CourseRow key={course.code} course={course} onTake={take} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
