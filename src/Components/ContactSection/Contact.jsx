import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact_main">
      <div className="contact_container">
        <h2>📞 Contact Us</h2>
        <p>
          Have questions or want to make a reservation? We’d love to hear from you!
          Fill out the form below or reach us through our contact details.
        </p>

        <div className="contact_content">
          {/* Contact Info */}
          <div className="contact_info">
            <p><i className="fa-solid fa-location-dot"></i> 123 Food Street, Gourmet City</p>
            <p><i className="fa-solid fa-phone"></i> +91 98765 43210</p>
            <p><i className="fa-solid fa-envelope"></i> info@myrestaurant.com</p>
          </div>

          {/* Contact Form */}
          <form className="contact_form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
