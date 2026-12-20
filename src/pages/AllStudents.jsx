import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, Pencil, Trash2, Users } from "lucide-react";

function AllStudents({ students, deleteStudent }) {
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const courses = [
    ...new Set(students.map((student) => student.course))
  ];

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(searchText) ||
        student.email.toLowerCase().includes(searchText);

      const matchesCourse =
        courseFilter === "All" || student.course === courseFilter;

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return matchesSearch && matchesCourse && matchesStatus;
    });
  }, [students, search, courseFilter, statusFilter]);

  const handleDelete = (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${student.name}?`
    );

    if (confirmed) {
      deleteStudent(student.id);
    }
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>All Students</h1>
          <p>Manage your student records.</p>
        </div>

        <Link to="/add-student" className="primary-button">
          + Add Student
        </Link>
      </div>

      <section className="content-card">
        <div className="filters">
          <div className="search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search name or email..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={courseFilter}
            onChange={(event) => setCourseFilter(event.target.value)}
          >
            <option value="All">All Courses</option>
            {courses.map((course) => (
              <option value={course} key={course}>
                {course}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="empty-state">
            <Users size={40} />
            <h3>No Students Found</h3>
            <p>Try changing your search or filter.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Semester</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>{student.semester}</td>
                    <td>
                      <span
                        className={`status ${
                          student.status === "Active"
                            ? "active-status"
                            : "inactive-status"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>

                    <td>
                      <div className="action-buttons">
                        <Link
                          to={`/edit-student/${student.id}`}
                          className="icon-button edit-button"
                          aria-label={`Edit ${student.name}`}
                          title="Edit"
                        >
                          <Pencil size={17} />
                        </Link>

                        <button
                          className="icon-button delete-button"
                          onClick={() => handleDelete(student)}
                          aria-label={`Delete ${student.name}`}
                          title="Delete"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="record-count">
          Showing {filteredStudents.length} of {students.length} students
        </p>
      </section>
    </div>
  );
}

export default AllStudents;
