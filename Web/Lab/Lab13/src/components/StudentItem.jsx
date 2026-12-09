// Lab Tasks 1 and 2: one row of the student list, with a Remove button
// that asks the parent to delete this student from state.
function StudentItem({ student, onRemove }) {
  return (
    <li className="student-item">
      <span className="student-info">
        <strong>{student.name}</strong>
        <span className="student-meta">
          {student.regNo} - {student.programme}
        </span>
      </span>
      <button
        type="button"
        className="remove-btn"
        onClick={() => onRemove(student.id)}
      >
        Remove
      </button>
    </li>
  );
}

export default StudentItem;
