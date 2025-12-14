import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title">PeopleFirst</h3>
          <p className="footer-description">
            Your trusted guide to government schemes and benefits. Empowering
            citizens with information.
          </p>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/schemes">All Schemes</Link>
            </li>
            <li>
              <Link to="/eligibility">Eligibility Checker</Link>
            </li>
            <li>
              <Link to="/documents">Document Guide</Link>
            </li>
            <li>
              <Link to="/contact">Contact Us</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Categories</h4>
          <ul className="footer-links">
            <li>
              <Link to="/schemes?category=Students">Students</Link>
            </li>
            <li>
              <Link to="/schemes?category=Women">Women</Link>
            </li>
            <li>
              <Link to="/schemes?category=Farmers">Farmers</Link>
            </li>
            <li>
              <Link to="/schemes?category=Senior Citizens">
                Senior Citizens
              </Link>
            </li>
            <li>
              <Link to="/schemes?category=Business">Business</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h4 className="footer-heading">Support</h4>
          <ul className="footer-links">
            <li>Helpline: 1800-XXX-XXXX</li>
            <li>Email: support@peoplefirst.gov.in</li>
            <li>Hours: Mon-Sat, 9 AM - 6 PM</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 PeopleFirst. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
