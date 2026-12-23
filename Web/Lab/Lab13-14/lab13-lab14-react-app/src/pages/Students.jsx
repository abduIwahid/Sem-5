import { useMemo, useState } from "react";
import AddStudentForm from "../components/AddStudentForm.jsx";
import SearchBar from "../components/SearchBar.jsx";
import StudentList from "../components/StudentList.jsx";

// Lab 13: search filter + total count + add/delete (state lives in App).
function Students({ students, onAdd, onDelete }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return students;
    return students.filter((s) =>
      [s.name, s.rollNo, s.department].some((v) => v.toLowerCase().includes(q))
    );
  }, [students, search]);

  return (
    <main className="page">
      <div className="page-heading">
        <div>
          <h1>Students</h1>
          <p>Total students: <strong>{students.length}</strong>
            {search && <> — showing <strong>{filtered.length}</strong> matching</>}</p>
        </div>
      </div>
      <AddStudentForm onAdd={onAdd} />
      <SearchBar
        id="student-search"
        label="Search students"
        value={search}
        onChange={setSearch}
        placeholder="Search by name, roll no or department..."
      />
      <StudentList students={filtered} totalCount={students.length} onDelete={onDelete} />
    </main>
  );
}

export default Students;
