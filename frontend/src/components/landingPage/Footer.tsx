import {
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import { FiMapPin } from "react-icons/fi";
import { IoCallOutline, IoMailOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <footer
      id="contact-section"
      className="contact-section-wrapper py-5 bg-navy text-white"
    >
      <div className="container">
        <div className="row g-4">
          {/* Brand and Intro Column */}
          <div className="col-lg-4">
            <div className="d-flex align-items-center mb-3">
              {/* Custom SVG logo matching Fastopay styling */}
              <svg
                width="36"
                height="36"
                viewBox="0 0 512 512"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="me-2"
              >
                <rect width="512" height="512" rx="128" fill="#FFFFFF" />
                <path
                  d="M160 128C142.3 128 128 142.3 128 160V352C128 369.7 142.3 384 160 384H288C341 384 384 341 384 288C384 235 341 192 288 192H224V160C224 142.3 209.7 128 192 128H160ZM224 256H288C305.7 256 320 270.3 320 288C320 305.7 305.7 320 288 320H224V256Z"
                  fill="#0052FF"
                />
              </svg>
              <span className="brand-name text-white fw-bold fs-4">
                FASTOPAY
              </span>
            </div>
            <p className="brand-description small mb-4">
              Empowering agile enterprises with smart, compliant payment
              infrastructure. Bridge the gap between corporate control and
              employee spending.
            </p>

            {/* Social Media Links */}
            <div className="d-flex gap-3 mb-4">
              <a href="#" className="social-icon-link" aria-label="LinkedIn">
                <FaLinkedin size={18} />
              </a>
              <a href="#" className="social-icon-link" aria-label="X (Twitter)">
                <FaXTwitter size={18} />
              </a>
              <a href="#" className="social-icon-link" aria-label="Facebook">
                <FaFacebookF size={18} />
              </a>
              <a href="#" className="social-icon-link" aria-label="Instagram">
                <FaInstagram size={18} />
              </a>
            </div>

            {/* App Store Downloads */}
            <div className="d-flex flex-wrap gap-2">
              <a href="#" className="store-badge-link">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  style={{ height: "40px" }}
                />
              </a>
              <a href="#" className="store-badge-link">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on the App Store"
                  style={{ height: "40px" }}
                />
              </a>
            </div>
          </div>

          {/* Product Links Column */}
          <div className="col-md-4 col-lg-2 offset-lg-1">
            <h6 className="column-title text-white mb-3">Product</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>
                <a href="#" className="footer-link">
                  Key Features
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Live Demo
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Pricing Plans
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Account Deletion
                </a>
              </li>
            </ul>
          </div>

          {/* Support Links Column */}
          <div className="col-md-4 col-lg-2">
            <h6 className="column-title text-white mb-3">Support</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>
                <a href="#" className="footer-link">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="col-md-4 col-lg-3">
            <h6 className="column-title text-white mb-3">Get in Touch</h6>
            <ul className="list-unstyled d-flex flex-column gap-3 small contact-info-list">
              {/* Location Row */}
              <li className="d-flex align-items-start gap-2">
                <span className="text-primary-blue mt-1">
                  <FiMapPin size={16} />
                </span>
                <span>
                  Ferolt India Pvt. Ltd.
                  <br />
                  Powai, Mumbai, Maharashtra, 400076
                </span>
              </li>

              {/* Email Row */}
              <li className="d-flex align-items-center gap-2">
                <span className="text-primary-blue d-flex align-items-center">
                  <IoMailOutline size={16} />
                </span>
                <a href="mailto:sales@fastopay.in" className="footer-link">
                  sales@fastopay.in
                </a>
              </li>

              {/* Telephone Row */}
              <li className="d-flex align-items-center gap-2">
                <span className="text-primary-blue d-flex align-items-center">
                  <IoCallOutline size={16} />
                </span>
                <a href="tel:+918855877754" className="footer-link">
                  +91 88558 77754
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="footer-divider" />

        {/* Footer Bottom Row */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 footer-bottom-text">
          <span>© 2026 FASTOPAY. DESIGNED WITH LOVE IN MUMBAI.</span>
          <div className="d-flex gap-4">
            <span>FINTECH V3.4.0</span>
            <span className="status-indicator">
              SYSTEM STATUS:{" "}
              <span className="status-operational">OPERATIONAL</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
