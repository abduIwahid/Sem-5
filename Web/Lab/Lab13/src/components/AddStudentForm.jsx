import { useState } from 'react';

// Lab Task 2 (pattern from Activity 3): controlled form. Submitting adds a
// new student through the parent callback; the page never reloads.
function AddStudentForm({ onAdd }) {
  const [name, setName] = useState('');
  const [regNo, setRegNo] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedRegNo = regNo.trim();
    if (!trimmedName || !trimmedRegNo) return;
    onAdd({ name: trimmedName, regNo: trimmedRegNo });
    setName('');
    setRegNo('');
  }

  return (
    <form className="add-student-form" onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Student name"
        aria-label="Student name"
      />
      <input
        value={regNo}
        onChange={e => setRegNo(e.target.value)}
        placeholder="Registration no. (e.g. FA24-BAI-024)"
        aria-label="Registration number"
      />
      <button type="submit">Add Student</button>
    </form>
  );
}

export default AddStudentForm;
