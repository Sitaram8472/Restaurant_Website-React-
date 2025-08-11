import "./Home.css";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Home = () => {
  return (
    <div className="home_main">
      {/* Left Section */}
      <div className="left_sec">
        <h1>Welcome to 🍽 MyRestaurant</h1>
        <p>
          Experience the taste of fresh and authentic flavors crafted with love
          and passion since 1998.
        </p>

        <div className="home_buttons">
          <a href="/menu" className="btn_primary">View Menu</a>
          <a href="/order" className="btn_secondary">Order Online</a>
        </div>

        {/* Social Media */}
        <div className="social_media">
          <a href="#"><FaFacebookF /></a>
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaTwitter /></a>
        </div>
      </div>

      {/* Right Section */}
      <div className="right_sec">
        <img
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="Delicious Food"
        />
      </div>
    </div>
  );
};

export default Home;
