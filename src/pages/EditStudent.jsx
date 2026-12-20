import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditStudent({ students, updateStudent }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = students.find((item) => item.id === id);

  const [form, setForm] = useState(() => ({
    name: student?.name || "",
    email: student?.email || "",
    course: student?.course || "",
    semester: student?.semester || "",
    status: student?.status || "Active"
  }));

  const [error, setError] = useState("");

  if (!student) {
    return (
      <div className="page">
        <h1>Student Not Found</h1>
        <p>This student record may have been deleted.</p>
        <button
          className="primary-button"
          onClick={() => navigate("/students")}
        >
          Back to Students
        </button>
      </div>
    );
  }

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.course ||
      !form.semester ||
      !form.status
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const result = updateStudent(id, {
      ...form,
      name: form.name.trim(),
      email: form.email.trim().toLowerCase()
    });

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate("/students");
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Edit Student</h1>
          <p>Update student information.</p>
        </div>
      </div>

      <section className="content-card form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Student Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Course</label>
            <select
              name="course"
              value={form.course}
              onChange={handleChange}
            >
              <option value="">Select Course</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Business Administration">Business Administration</option>
              <option value="Psychology">Psychology</option>
            </select>
          </div>

          <div className="form-group">
            <label>Semester</label>
            <select
              name="semester"
              value={form.semester}
              onChange={handleChange}
            >
              <option value="">Select Semester</option>
              {Array.from({ length: 8 }, (_, index) => (
                <option key={index + 1} value={`${index + 1}`}>
                  Semester {index + 1}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          {error && <p className="error-message">{error}</p>}

          <div className="form-actions">
            <button type="submit" className="primary-button">
              Update Student
            </button>

            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate("/students")}
            >
              Cancel
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default EditStudent;
