import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  Info,
  Mail,
  GraduationCap
} from "lucide-react";

function Sidebar() {
  const links = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/add-student", label: "Add Student", icon: UserPlus },
    { path: "/students", label: "All Students", icon: Users },
    { path: "/about", label: "About", icon: Info },
    { path: "/contact", label: "Contact", icon: Mail }
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <GraduationCap size={25} />
        </div>
        <div>
          <h2>StudentHub</h2>
          <span>Management System</span>
        </div>
      </div>

      <p className="menu-heading">MAIN MENU</p>

      <nav className="navigation">
        {links.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>StudentHub</p>
        <small>Student Management System</small>
      </div>
    </aside>
  );
}

export default Sidebar;
