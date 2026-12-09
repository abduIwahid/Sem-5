import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductCard from './components/ProductCard';
import Card from './components/Card';
import SearchBar from './components/SearchBar';
import StudentList from './components/StudentList';
import AddStudentForm from './components/AddStudentForm';

// Activity 2 data: products rendered through the reusable ProductCard.
const products = [
  { id: 1, name: 'Wireless Headphones', price: 4999, inStock: true },
  { id: 2, name: 'Mechanical Keyboard', price: 8999, inStock: false },
  { id: 3, name: 'USB-C Hub', price: 2499, inStock: true }
];

// Lab Task 1 data: the initial student list, stored in state in App.
const initialStudents = [
  { id: 1, name: 'Abdul Wahid', regNo: 'FA24-BAI-024', programme: 'BS Artificial Intelligence' },
  { id: 2, name: 'Saeed Shah', regNo: 'FA24-BAI-032', programme: 'BS Artificial Intelligence' },
  { id: 3, name: 'Ayesha Khan', regNo: 'FA24-BAI-011', programme: 'BS Artificial Intelligence' },
  { id: 4, name: 'Muhammad Bilal', regNo: 'FA24-BAI-017', programme: 'BS Artificial Intelligence' },
  { id: 5, name: 'Fatima Noor', regNo: 'FA24-BAI-041', programme: 'BS Artificial Intelligence' }
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [query, setQuery] = useState('');

  // Task 1: case-insensitive substring filter on the student name.
  const visibleStudents = students.filter(student =>
    student.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  // Task 2: add a new student (id generated from the current list).
  function handleAddStudent({ name, regNo }) {
    const nextId = students.reduce((max, s) => Math.max(max, s.id), 0) + 1;
    setStudents(prev => [
      ...prev,
      { id: nextId, name, regNo, programme: 'BS Artificial Intelligence' }
    ]);
  }

  // Task 2: remove a student by id.
  function handleRemoveStudent(id) {
    setStudents(prev => prev.filter(student => student.id !== id));
  }

  return (
    <>
      <Header />

      <main>
        {/* Activity 2: reusable ProductCard rendered from a list */}
        <Card title="Activity 2 - Product Cards">
          <div className="product-grid">
            {products.map(item => (
              <ProductCard
                key={item.id}
                name={item.name}
                price={item.price}
                inStock={item.inStock}
              />
            ))}
          </div>
        </Card>

        {/* Lab Tasks 1 and 2: searchable student list with add and remove */}
        <Card title="Lab Tasks 1 and 2 - Student List">
          <SearchBar query={query} onQueryChange={setQuery} />
          <AddStudentForm onAdd={handleAddStudent} />
          <p className="count-line">
            Showing {visibleStudents.length} of {students.length} students
          </p>
          <StudentList students={visibleStudents} onRemove={handleRemoveStudent} />
        </Card>

        {/* Lab Task 3: Card with a title, and Card relying on the default */}
        <Card title="Lab Task 3 - Card With a Title">
          <p>This card received its heading from the title prop.</p>
        </Card>

        <Card>
          <p>
            This card was used without a title prop, so the heading above falls
            back to the default value, Untitled.
          </p>
        </Card>
      </main>

      <Footer />
    </>
  );
}

export default App;
