import { useState } from "react";
import { Mail, MessageSquare } from "lucide-react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // Frontend demonstration only: no email server is connected.
    setSuccess("Your message has been submitted successfully.");

    setForm({
      name: "",
      email: "",
      message: ""
    });
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Contact Us</h1>
          <p>Send us your questions or feedback.</p>
        </div>
      </div>

      <section className="content-card form-card">
        <div className="contact-heading">
          <MessageSquare size={30} />
          <h2>Get in Touch</h2>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your Name</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
            />
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message..."
            />
          </div>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          <button type="submit" className="primary-button">
            <Mail size={17} />
            Send Message
          </button>
        </form>

        <p className="contact-note">
          This is a frontend demonstration form. It does not send
          messages to an email account.
        </p>
      </section>
    </div>
  );
}

export default Contact;
