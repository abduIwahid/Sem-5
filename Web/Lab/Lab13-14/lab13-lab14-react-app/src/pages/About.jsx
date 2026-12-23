function About() {
  return (
    <main className="page">
      <h1>About This App</h1>
      <section className="panel">
        <h2>Lab 13 — React Basics</h2>
        <ul>
          <li>JSX and reusable components: Header, Footer, StudentCard, StudentList, Counter, AddStudentForm, SearchBar.</li>
          <li>Students array rendered with <code>map()</code> and <code>key</code>.</li>
          <li>Search filter, controlled add-student form with validation, delete student.</li>
          <li>Status badge from CGPA: Excellent / Good / Needs Improvement.</li>
        </ul>
      </section>
      <section className="panel">
        <h2>Lab 14 — Hooks, Routing and API</h2>
        <ul>
          <li><code>useState</code> counter, <code>useEffect</code> for title + data fetching, <code>useRef</code> to focus an input.</li>
          <li>React Router pages: Home, About, Students, API Users and a Not Found page.</li>
          <li>Users fetched from JSONPlaceholder with loading, error and search states.</li>
        </ul>
      </section>
      <section className="panel">
        <h2>Student</h2>
        <p><strong>Abdul Wahid</strong> — FA24-BAI-024, BS Artificial Intelligence, Semester 5.</p>
        <p>COMSATS University Islamabad, Attock Campus.</p>
      </section>
    </main>
  );
}

export default About;
