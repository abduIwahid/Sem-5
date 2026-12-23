import { useEffect, useRef, useState } from "react";

// Lab 13: controlled add-student form with validation.
// Lab 14: useRef to focus the name input.
const emptyForm = { name: "", rollNo: "", department: "", semester: "", cgpa: "" };

function AddStudentForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState([]);
  const [success, setSuccess] = useState("");
  const nameInputRef = useRef(null);

  // Focus the first input when the form first appears.
  useEffect(() => { nameInputRef.current?.focus(); }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop page reload
    const newErrors = [];
    if (!form.name.trim()) newErrors.push("Name is required.");
    if (!form.rollNo.trim()) newErrors.push("Roll No is required.");
    if (!form.department.trim()) newErrors.push("Department is required.");
    const semester = Number(form.semester);
    if (!form.semester || Number.isNaN(semester) || semester < 1 || semester > 8)
      newErrors.push("Semester must be between 1 and 8.");
    const cgpa = Number(form.cgpa);
    if (form.cgpa === "" || Number.isNaN(cgpa) || cgpa < 0 || cgpa > 4)
      newErrors.push("CGPA must be between 0 and 4.");

    if (newErrors.length > 0) { setErrors(newErrors); setSuccess(""); return; }

    onAdd({
      id: Date.now(),
      name: form.name.trim(),
      rollNo: form.rollNo.trim(),
      department: form.department.trim(),
      semester,
      cgpa,
    });
    setForm(emptyForm);
    setErrors([]);
    setSuccess("Student added successfully.");
    nameInputRef.current?.focus();
  }

  return (
    <section className="panel" aria-labelledby="add-student-heading">
      <h2 id="add-student-heading">Add Student</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field">
            <label htmlFor="student-name">Name</label>
            <input id="student-name" name="name" ref={nameInputRef} value={form.name}
              onChange={handleChange} placeholder="e.g. Abdul Wahid" />
          </div>
          <div className="field">
            <label htmlFor="student-roll">Roll No</label>
            <input id="student-roll" name="rollNo" value={form.rollNo}
              onChange={handleChange} placeholder="e.g. FA24-BAI-024" />
          </div>
          <div className="field">
            <label htmlFor="student-department">Department</label>
            <input id="student-department" name="department" value={form.department}
              onChange={handleChange} placeholder="e.g. BS Artificial Intelligence" />
          </div>
          <div className="field">
            <label htmlFor="student-semester">Semester (1-8)</label>
            <input id="student-semester" name="semester" type="number" min="1" max="8"
              value={form.semester} onChange={handleChange} placeholder="e.g. 5" />
          </div>
          <div className="field">
            <label htmlFor="student-cgpa">CGPA (0-4)</label>
            <input id="student-cgpa" name="cgpa" type="number" min="0" max="4" step="0.01"
              value={form.cgpa} onChange={handleChange} placeholder="e.g. 3.46" />
          </div>
        </div>

        {errors.length > 0 && (
          <div className="alert alert-error" role="alert">
            <p><strong>Please fix:</strong></p>
            <ul>{errors.map((e) => <li key={e}>{e}</li>)}</ul>
          </div>
        )}
        {success && <p className="alert alert-success" role="status">{success}</p>}

        <div className="button-row">
          <button type="submit" className="btn">Add Student</button>
          <button type="button" className="btn btn-secondary"
            onClick={() => nameInputRef.current?.focus()}>
            Focus Name Input (useRef)
          </button>
        </div>
      </form>
    </section>
  );
}

export default AddStudentForm;
