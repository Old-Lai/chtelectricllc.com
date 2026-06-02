import { useState } from "react";
import "./App.css";

function App() {
  const [email, setEmail] = useState("");

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert(`Thank you for contacting us! We'll reach out to ${email} soon.`);
    setEmail("");
  };

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-brand">
            <h1>CHT Electric LLC</h1>
          </div>
          <ul className="nav-links">
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>Professional Line Voltage Solutions</h2>
            <p>
              Expert electrical systems for industrial and commercial
              applications
            </p>
            <a href="#contact" className="cta-button">
              Get in Touch
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">⚡</div>
              <h3>Line Voltage Equipment</h3>
              <p>
                High-quality line voltage systems and components for demanding
                industrial applications
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔧</div>
              <h3>Installation & Setup</h3>
              <p>
                Professional installation and configuration of electrical
                systems by certified technicians
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">🛡️</div>
              <h3>Maintenance & Support</h3>
              <p>
                Ongoing maintenance, troubleshooting, and technical support for
                your systems
              </p>
            </div>
            <div className="service-card">
              <div className="service-icon">📋</div>
              <h3>Consultation</h3>
              <p>
                Expert advice on system design, upgrades, and compliance with
                electrical standards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2>About CHT Electric LLC</h2>
          <div className="about-content">
            <p>
              CHT Electric LLC specializes in providing comprehensive line
              voltage electrical solutions for industrial, commercial, and
              specialized applications. With years of experience in the
              electrical industry, we deliver reliable, safe, and efficient
              systems tailored to your specific needs.
            </p>
            <div className="about-features">
              <div className="feature">
                <h4>✓ Certified Professionals</h4>
                <p>Licensed and certified electrical technicians</p>
              </div>
              <div className="feature">
                <h4>✓ Quality Guaranteed</h4>
                <p>Premium components and rigorous testing</p>
              </div>
              <div className="feature">
                <h4>✓ Fast Turnaround</h4>
                <p>Efficient project completion and support</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2>Get in Touch</h2>
          <div className="contact-content">
            <div className="contact-form">
              <form onSubmit={handleContactSubmit}>
                <input
                  type="email"
                  placeholder="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <textarea
                  placeholder="Your Message"
                  rows={5}
                  required
                ></textarea>
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>
                <strong>Company:</strong> CHT Electric LLC
              </p>
              <p>
                <strong>Specialization:</strong> Line Voltage Systems &
                Solutions / Network Cabling
              </p>
              <p>
                <strong>Email:</strong> info@chtelectric.com
              </p>
              {/* <p>
                <strong>Phone:</strong> (555) 123-4567
              </p> */}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 CHT Electric LLC. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
