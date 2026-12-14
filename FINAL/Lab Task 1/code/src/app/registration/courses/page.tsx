import Link from "next/link";
import { initialCourses, courseSlug, seatLabel, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <div>
      <h1>Offered Courses</h1>
      <p className="muted">All courses offered this semester. Click a code for details.</p>

      <table>
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
            <th>Credits</th>
            <th>Prerequisite</th>
            <th>Seats</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {initialCourses.map((course) => (
            <tr key={course.code}>
              <td>
                <Link href={`/registration/courses/${courseSlug(course.code)}`}>{course.code}</Link>
              </td>
              <td>{course.name}</td>
              <td>{course.credits}</td>
              <td>{course.prereq.length ? course.prereq.join(", ") : "None"}</td>
              <td>
                {course.enrolled} / {MAX_SEATS}
              </td>
              <td className={course.enrolled >= MAX_SEATS ? "full" : "left"}>{seatLabel(course)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
