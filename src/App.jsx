import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import AllStudents from "./pages/AllStudents";
import EditStudent from "./pages/EditStudent";
import About from "./pages/About";
import Contact from "./pages/Contact";

const STORAGE_KEY = "studenthub_students";

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Save student records whenever they change.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  // Add a new student after checking duplicate email.
  const addStudent = (student) => {
    const duplicate = students.some(
      (item) =>
        item.email.toLowerCase() === student.email.toLowerCase()
    );

    if (duplicate) {
      return { success: false, message: "This email already exists." };
    }

    const newStudent = {
      ...student,
      id: crypto.randomUUID()
    };

    setStudents((previous) => [...previous, newStudent]);

    return { success: true };
  };

  // Update an existing student.
  const updateStudent = (id, updatedStudent) => {
    const duplicate = students.some(
      (item) =>
        item.id !== id &&
        item.email.toLowerCase() === updatedStudent.email.toLowerCase()
    );

    if (duplicate) {
      return { success: false, message: "This email already exists." };
    }

    setStudents((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, ...updatedStudent } : item
      )
    );

    return { success: true };
  };

  // Delete a student.
  const deleteStudent = (id) => {
    setStudents((previous) =>
      previous.filter((student) => student.id !== id)
    );
  };

  return (
    <div className="app-layout">
      <Sidebar />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={<Dashboard students={students} />}
          />

          <Route
            path="/add-student"
            element={<AddStudent addStudent={addStudent} />}
          />

          <Route
            path="/students"
            element={
              <AllStudents
                students={students}
                deleteStudent={deleteStudent}
              />
            }
          />

          <Route
            path="/edit-student/:id"
            element={
              <EditStudent
                students={students}
                updateStudent={updateStudent}
              />
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route
            path="*"
            element={
              <div className="page">
                <h1>404 - Page Not Found</h1>
                <p>The page you are looking for does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
