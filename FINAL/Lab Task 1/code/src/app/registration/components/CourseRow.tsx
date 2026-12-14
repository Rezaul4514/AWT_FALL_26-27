import { type Course, MAX_SEATS, seatLabel } from "../data";

export default function CourseRow({
  course,
  onTake,
}: {
  course: Course;
  onTake: (code: string) => void;
}) {
  return (
    <tr>
      <td>{course.code}</td>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length ? course.prereq.join(", ") : "None"}</td>
      <td>
        {course.enrolled} / {MAX_SEATS}
      </td>
      <td className={course.enrolled >= MAX_SEATS ? "full" : "left"}>{seatLabel(course)}</td>
      <td>
        <button className="btn btn-take" aria-label={`Take ${course.code}`} onClick={() => onTake(course.code)}>
          Take
        </button>
      </td>
    </tr>
  );
}
