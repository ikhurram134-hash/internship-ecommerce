import React from "react";
import {
  BsFacebook,
  BsTwitter,
  BsLinkedin,
  BsInstagram,
  BsYoutube,
  BsBag
} from "react-icons/bs";
import { HiOutlineMail } from "react-icons/hi";


function Footer() {
  return (
    <footer className="footer">

      {/* Newsletter */}
      <div className="footer-newsletter">
        <h2>Subscribe on our newsletter</h2>

        <p>
          Get daily news on upcoming offers from many
          suppliers all over the world
        </p>

        <div className="newsletter-form">
          <div className="input-wrapper">
            <HiOutlineMail />
            <input
              type="email"
              placeholder="Email"
            />
          </div>

          <button>Subscribe</button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">

          <div className="brand-logo">
            <BsBag />
          </div>

          <h3>Brand</h3>

          <p>
            Best information about the company
            goes here but now lorem ipsum is
          </p>

          <div className="social-icons">
            <BsFacebook />
            <BsTwitter />
            <BsLinkedin />
            <BsInstagram />
            <BsYoutube />
          </div>
        </div>

        {/* Links */}
        <div className="footer-column">
          <h4>About</h4>
          <a href="/">About Us</a>
          <a href="/">Find Store</a>
          <a href="/">Categories</a>
          <a href="/">Blogs</a>
        </div>

        <div className="footer-column">
          <h4>Partnership</h4>
          <a href="/">About Us</a>
          <a href="/">Find Store</a>
          <a href="/">Categories</a>
          <a href="/">Blogs</a>
        </div>

        <div className="footer-column">
          <h4>Information</h4>
          <a href="/">Help Center</a>
          <a href="/">Money Refund</a>
          <a href="/">Shipping</a>
          <a href="/">Contact Us</a>
        </div>

        <div className="footer-column">
          <h4>For Users</h4>
          <a href="/">Login</a>
          <a href="/">Register</a>
          <a href="/">Settings</a>
          <a href="/">My Orders</a>
        </div>

        {/* Apps */}
        <div className="footer-column">
          <h4>Get App</h4>

          <img
            className="store-btn"
            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
            alt="App Store"
          />

          <img
            className="store-btn"
            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
            alt="Google Play"
          />
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>© 2023 Ecommerce.</p>

        <div className="language">
          🇺🇸 English
        </div>
      </div>

    </footer>
  );
}

export default Footer;