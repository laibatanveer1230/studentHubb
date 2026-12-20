import { Users, UserCheck, UserX, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

function Dashboard({ students }) {
  const total = students.length;
  const active = students.filter(
    (student) => student.status === "Active"
  ).length;
  const inactive = students.filter(
    (student) => student.status === "Inactive"
  ).length;

  const cards = [
    {
      title: "Total Students",
      count: total,
      icon: Users,
      className: "purple"
    },
    {
      title: "Active Students",
      count: active,
      icon: UserCheck,
      className: "green"
    },
    {
      title: "Inactive Students",
      count: inactive,
      icon: UserX,
      className: "orange"
    }
  ];

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome to your StudentHub dashboard.</p>
        </div>

        <Link to="/add-student" className="primary-button">
          + Add Student
        </Link>
      </div>

      <div className="stats-grid">
        {cards.map(({ title, count, icon: Icon, className }) => (
          <div className="stat-card" key={title}>
            <div className={`stat-icon ${className}`}>
              <Icon size={25} />
            </div>
            <div>
              <p>{title}</p>
              <h2>{count}</h2>
            </div>
          </div>
        ))}
      </div>

      <section className="content-card">
        <div className="section-heading">
          <h2>Recent Students</h2>
          <Link to="/students">View All</Link>
        </div>

        {students.length === 0 ? (
          <div className="empty-state">
            <GraduationCap size={40} />
            <h3>No Students Yet</h3>
            <p>Add your first student to see records here.</p>
            <Link to="/add-student" className="primary-button">
              Add Student
            </Link>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {[...students].slice(-5).reverse().map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.course}</td>
                    <td>
                      <span
                        className={`status ${
                          student.status === "Active" ? "active-status" : "inactive-status"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
