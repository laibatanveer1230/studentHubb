import { GraduationCap, Users, ShieldCheck, Search } from "lucide-react";

function About() {
  const features = [
    {
      icon: Users,
      title: "Student Management",
      description: "Add, view, edit and delete student records."
    },
    {
      icon: Search,
      title: "Search and Filters",
      description: "Find students using their name, email or course."
    },
    {
      icon: ShieldCheck,
      title: "Data Storage",
      description: "Student records are saved in browser LocalStorage."
    }
  ];

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>About StudentHub</h1>
          <p>Learn more about our student management system.</p>
        </div>
      </div>

      <section className="content-card about-intro">
        <GraduationCap size={45} />
        <h2>Welcome to StudentHub</h2>
        <p>
          StudentHub is a React JS based Student Management System.
          It helps users manage student information through a simple
          and user-friendly interface.
        </p>
      </section>

      <div className="feature-grid">
        {features.map(({ icon: Icon, title, description }) => (
          <div className="content-card feature-card" key={title}>
            <Icon size={30} />
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
