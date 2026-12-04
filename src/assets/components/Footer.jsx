import { useState } from "react";
import FooterColumn from "./FooterColumn";
import "../styles/Footer.css";

function Footer() {
  // openSection remembers which column is open. null means all closed.
  const [openSection, setOpenSection] = useState("company");

  function toggleSection(name) {
    if (openSection === name) {
      setOpenSection(null); // clicking the open one closes it
    } else {
      setOpenSection(name); // clicking another opens it and closes the old one
    }
  }

  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <a href="#home" className="footer-logo">
          <img src="/images/MOBILE LOGO-White 1.png"  className="img-logo" alt="MEMMCOL" />
        </a>

        <div className="footer-columns">
          <FooterColumn
            title="Company"
            isOpen={openSection === "company"}
            onToggle={() => toggleSection("company")}
          >
            <li><a href="#">Meters</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#">Utility Software</a></li>
            <li><a href="#">API Documentation</a></li>
            <li><a href="#">Enhancement Panel</a></li>
            <li><a href="#">Electrical Materials</a></li>
            <li><a href="#about">About Us</a></li>
          </FooterColumn>

          <FooterColumn
            title="Media"
            isOpen={openSection === "media"}
            onToggle={() => toggleSection("media")}
          >
            <li><a href="#">Blog</a></li>
            <li><a href="#">News</a></li>
            <li><a href="#">CSR</a></li>
          </FooterColumn>

          <FooterColumn
            title="Contact Us"
            isOpen={openSection === "contact"}
            onToggle={() => toggleSection("contact")}
          >
            <li><a href="mailto:info@memmcol.com">info@memmcol.com</a></li>
            <li><a href="tel:+2349076661264">+234 907 666 1264</a></li>
            <li>KM 40 Lagos/Ibadan Expressway, Orimerunmu, Ogun State</li>
          </FooterColumn>

          <FooterColumn
            title="Policies"
            isOpen={openSection === "policies"}
            onToggle={() => toggleSection("policies")}
          >
            <li><a href="#">Refund Policy <span className="external-arrow">↗</span></a></li>
            <li><a href="#">Privacy Policy <span className="external-arrow">↗</span></a></li>
            <li><a href="#">Terms of Use <span className="external-arrow">↗</span></a></li>
          </FooterColumn>
        </div>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          © {new Date().getFullYear()}, Powered by MEMMCOL. All rights reserved.
        </p>
        <div className="footer-socials">
          <a href="#"><img src="/images/fi_5968830.png" alt="X" /></a>
          <a href="#"><img src="/images/Group.png" alt="WhatsApp" /></a>
          <a href="#"><img src="/images/Frame.png" alt="Instagram" /></a>
          <a href="#"><img src="/images/Vector.png" alt="Facebook" /></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;