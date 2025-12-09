import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import FAQAccordion from '../components/FAQAccordion';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // This is a static UI, so we'll just show a success message
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <h1 className="page-title">Contact & Help</h1>
        <p className="page-subtitle">
          Get in touch with us for any queries or support regarding government schemes
        </p>
      </div>

      <div className="contact-content">
        <div className="contact-section">
          <div className="contact-info">
            <h2>Get in Touch</h2>
            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon-wrapper">
                  <Phone className="method-icon" size={28} />
                </div>
                <div className="method-details">
                  <h3>Helpline</h3>
                  <p>1800-XXX-XXXX</p>
                  <span className="method-hours">Mon-Sat, 9 AM - 6 PM</span>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon-wrapper">
                  <Mail className="method-icon" size={28} />
                </div>
                <div className="method-details">
                  <h3>Email</h3>
                  <p>support@peoplefirst.gov.in</p>
                  <span className="method-hours">24/7 Email Support</span>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon-wrapper">
                  <MapPin className="method-icon" size={28} />
                </div>
                <div className="method-details">
                  <h3>Office Address</h3>
                  <p>Government Schemes Portal<br />Chennai, Tamil Nadu - 600001</p>
                  <span className="method-hours">Visit by appointment</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="What is your query about?"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Enter your message..."
                ></textarea>
              </div>

              <button type="submit" className="submit-button">
                <Send size={18} style={{ marginRight: '8px' }} />
                Send Message
              </button>

              {submitted && (
                <div className="success-message">
                  <CheckCircle2 size={20} style={{ marginRight: '8px' }} />
                  Thank you! Your message has been sent. We'll get back to you soon.
                </div>
              )}
            </form>
          </div>
        </div>

        <div className="faq-section">
          <FAQAccordion />
        </div>
      </div>
    </div>
  );
}

export default Contact;

