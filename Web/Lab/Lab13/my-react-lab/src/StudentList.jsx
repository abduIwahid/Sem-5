function StudentList() {
 const students = ["Ali", "Ahmed", "Sara", "Usman"];
 return (
 <div>
 <h2>Student List</h2>
 {students.map((student) => (
 <p key={student}>{student}</p>
 ))}
 </div>
 );
}
export default StudentList;