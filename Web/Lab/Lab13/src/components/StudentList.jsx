import StudentItem from './StudentItem';

// Lab Task 1: renders the (already filtered) students with map() and a
// stable key for every item.
function StudentList({ students, onRemove }) {
  if (students.length === 0) {
    return <p className="empty-message">No students match your search.</p>;
  }

  return (
    <ul className="student-list">
      {students.map(student => (
        <StudentItem key={student.id} student={student} onRemove={onRemove} />
      ))}
    </ul>
  );
}

export default StudentList;
