// Lab 13: one student card. Status badge is decided from CGPA.
function getStatus(cgpa) {
  if (cgpa >= 3.5) return { text: "Excellent", className: "badge excellent" };
  if (cgpa >= 3.0) return { text: "Good", className: "badge good" };
  return { text: "Needs Improvement", className: "badge needs-improvement" };
}

function StudentCard({ student, onDelete }) {
  const status = getStatus(student.cgpa);
  return (
    <article className="student-card">
      <div className="student-card-top">
        <h3>{student.name}</h3>
        <span className={status.className}>{status.text}</span>
      </div>
      <dl className="student-details">
        <div><dt>Roll No</dt><dd>{student.rollNo}</dd></div>
        <div><dt>Department</dt><dd>{student.department}</dd></div>
        <div><dt>Semester</dt><dd>{student.semester}</dd></div>
        <div><dt>CGPA</dt><dd>{Number(student.cgpa).toFixed(2)}</dd></div>
      </dl>
      <button
        type="button"
        className="btn btn-danger"
        onClick={() => onDelete(student.id)}
        aria-label={`Delete ${student.name}`}
      >
        Delete Student
      </button>
    </article>
  );
}

export default StudentCard;
