import StudentCard from "./StudentCard.jsx";

// Lab 13: list rendering with map() + key, plus empty states.
function StudentList({ students, totalCount, onDelete }) {
  if (totalCount === 0) {
    return (
      <div className="empty-state" role="status">
        <h3>No students yet</h3>
        <p>Add your first student using the form above.</p>
      </div>
    );
  }
  if (students.length === 0) {
    return (
      <div className="empty-state" role="status">
        <h3>No student found</h3>
        <p>Try a different name, roll number or department in the search.</p>
      </div>
    );
  }
  return (
    <div className="student-grid">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default StudentList;
