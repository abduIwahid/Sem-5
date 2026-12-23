import StudentItem from "./StudentItem";

function StudentList({ students, onRemove }) {
  return (
    <div>
      <h2>Student List</h2>
      {students.length === 0 ? (
        <p>No students found.</p>
      ) : (
        students.map((student) => (
          <StudentItem
            key={student.id}
            student={student}
            onRemove={onRemove}
          />
        ))
      )}
    </div>
  );
}

export default StudentList;
