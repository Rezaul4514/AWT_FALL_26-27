import { type Course, MAX_CREDITS } from "../data";

export default function RegisteredList({
  courses,
  totalCredits,
  onDrop,
}: {
  courses: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
}) {
  return (
    <div className="card">
      <h2 style={{ marginTop: 0 }}>Registered courses</h2>

      {courses.length === 0 ? (
        <p className="muted">No courses registered yet.</p>
      ) : (
        <table>
          <tbody>
            {courses.map((course) => (
              <tr key={course.code}>
                <td>{course.code}</td>
                <td>{course.name}</td>
                <td>{course.credits} cr</td>
                <td>
                  <button className="btn btn-drop" aria-label={`Drop ${course.code}`} onClick={() => onDrop(course.code)}>
                    Drop
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p className="total">
        Total credits: {totalCredits} / {MAX_CREDITS}
      </p>
    </div>
  );
}
