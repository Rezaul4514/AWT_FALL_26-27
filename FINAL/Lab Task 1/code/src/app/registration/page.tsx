import Link from "next/link";
import { student } from "./data";

export default function HomePage() {
  return (
    <div>
      <h1>Welcome to AIUB Course Registration</h1>
      <p className="muted">Register for your courses for this semester.</p>

      <div className="card">
        <h2>Student</h2>
        <p>
          <strong>{student.name}</strong> ({student.id})
        </p>
        <p className="muted">Completed courses:</p>
        <div>
          {student.completed.map((code) => (
            <span key={code} className="badge">
              {code}
            </span>
          ))}
        </div>
      </div>

      <div className="card">
        <h2>Registration rules</h2>
        <ol className="rules">
          <li>You cannot take a course you have already registered.</li>
          <li>You must have passed every prerequisite of the course.</li>
          <li>The course must have a free seat (maximum 40 students).</li>
          <li>Your total credits cannot go above 17.</li>
        </ol>
      </div>

      <Link href="/registration/register" className="btn-start">
        Start registration
      </Link>
    </div>
  );
}
