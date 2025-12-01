import "../styles/Navbar.css";
import { useEffect } from 'react';


export default function Footer() {

  return (
    <section className="footer-container">
      <div className="footer">
        <div className="footer-heading footer-1">
          <h2>About</h2>
          <a href="#">Blog</a>
          <a href="#">Demo</a>
          <a href="#">Investors</a>
          <a href="#">Terms of Service</a>
        </div>
        <div className="footer-heading footer-2">
          <h2>Quick Links</h2>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
          <a href="#">Donate</a>
        </div>
        <div className="footer-heading footer-3">
          <h2>Social Media</h2>
          <a href="#">Instagram</a>
          <a href="#">Telegram</a>
          <a href="#">Investors</a>
          <a href="#">Terms of Service</a>
        </div>
        <div className="footer-email-form fade-up">
          <h2>Join our Newsletter</h2>
          <input type="email" id="footer-email" placeholder="Enter your email address" />
          <input type="submit" defaultValue="Send" id="footer-email-btn" />
        </div>
      </div>
    </section>

  );
}
