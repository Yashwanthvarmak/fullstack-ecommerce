import React from "react";
import "../../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>Alveo</h2>
            <p>Curated luxury essentials crafted for the discerning individual. Timeless style, exceptional quality.</p>
          </div>

          <div className="footer-links">
            <h4>Navigation</h4>
            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="/products">Collection</a></li>
              <li><a href="/cart">Cart</a></li>
              <li><a href="/orders">My Orders</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Categories</h4>
            <ul>
              <li><a href="/products?category=Clothing">Clothing</a></li>
              <li><a href="/products?category=Beauty">Beauty</a></li>
              <li><a href="/products?category=Electronics">Electronics</a></li>
              <li><a href="/products?category=Home">Home</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Support</h4>
            <ul>
              <li><a href="/">FAQ</a></li>
              <li><a href="/">Contact Us</a></li>
              <li><a href="/">Privacy Policy</a></li>
              <li><a href="/">Returns</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Alveo. All rights reserved.</p>
          <p>Secure payments powered by Stripe</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
