function StudentItem({ student, onRemove }) {
  return (
    <div>
      <span>{student.name}</span>{" "}
      <button onClick={() => onRemove(student.id)}>Remove</button>
    </div>
  );
}

export default StudentItem;
