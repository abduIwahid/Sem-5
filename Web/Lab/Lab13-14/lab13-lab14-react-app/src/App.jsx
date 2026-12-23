import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import initialStudents from "./data/students.js";
import About from "./pages/About.jsx";
import ApiUsers from "./pages/ApiUsers.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Students from "./pages/Students.jsx";
import "./App.css";

// App: shared students state + all routes (Lab 14).
function App() {
  const [students, setStudents] = useState(initialStudents);

  const addStudent = (student) => setStudents((prev) => [student, ...prev]);
  const deleteStudent = (id) => setStudents((prev) => prev.filter((s) => s.id !== id));

  return (
    <div className="app">
      <Header />
      <Routes>
        <Route path="/" element={<Home totalStudents={students.length} />} />
        <Route path="/about" element={<About />} />
        <Route path="/students" element={
          <Students students={students} onAdd={addStudent} onDelete={deleteStudent} />
        } />
        <Route path="/api-users" element={<ApiUsers />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
