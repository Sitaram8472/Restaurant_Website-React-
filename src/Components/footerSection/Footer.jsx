import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const links = [
    { id: 1, name: "Home", path: "/" },
    { id: 2, name: "Menu", path: "/menu" },
    { id: 3, name: "About Us", path: "/about" },
    { id: 4, name: "Contact", path: "/contact" },
    { id: 5, name: "Order Online", path: "/order" },
  ];

  return (
    <footer className="footer_main">
      <div className="footer_container">
        
        {/* About Section */}
        <div className="footer_about">
          <h2>🍽 MyRestaurant</h2>
          <p>Serving fresh flavors since 1998. Quality ingredients, unforgettable taste.</p>
        </div>

        {/* Quick Links */}
        <div className="footer_links">
          <h3>Quick Links</h3>
          <ul>
            {links.map((link) => (
              <li key={link.id}>
                <a href={link.path}>{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer_contact">
          <h3>Contact Us</h3>
          <p>📍 123 Main Street, City</p>
          <p>📞 +91 98765 43210</p>
          <p>🕒 Mon-Sun: 10 AM - 11 PM</p>
        </div>

        {/* Social Icons */}
        <div className="footer_social">
          <h3>Follow Us</h3>
          <div className="social_icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer_bottom">
        <p>© {new Date().getFullYear()} MyRestaurant. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
