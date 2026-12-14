import { notFound } from "next/navigation";
import Link from "next/link";
import { initialCourses, student, courseSlug, seatLabel, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const course = initialCourses.find((c) => courseSlug(c.code) === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <div>
      <p>
        <Link href="/registration/courses">← Back to courses</Link>
      </p>

      <h1>
        {course.code} — {course.name}
      </h1>

      <div className="card">
        <p>Credits: {course.credits}</p>
        <p>Prerequisite: {course.prereq.length ? course.prereq.join(", ") : "None"}</p>
        <p>
          Seats: {course.enrolled} / {MAX_SEATS}{" "}
          <span className={course.enrolled >= MAX_SEATS ? "full" : "left"}>({seatLabel(course)})</span>
        </p>
        <p>
          {missing ? (
            <span className="not-eligible">Not eligible: missing {missing}</span>
          ) : (
            <span className="eligible">Eligible</span>
          )}
        </p>
      </div>
    </div>
  );
}
