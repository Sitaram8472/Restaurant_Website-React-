import "./Service.css";

const Service = () => {
  return (
    <section className="service_main">
      <div className="service_container">
        <h2>🍽 Our Services</h2>
        <div className="service_list">
          <div className="service_item">
            <h3>🍛 Dine-In Experience</h3>
            <p>
              Enjoy a cozy atmosphere with freshly cooked meals served to your table.
              Perfect for family gatherings, date nights, and celebrations.
            </p>
          </div>

          <div className="service_item">
            <h3>🥡 Takeaway</h3>
            <p>
              Order your favorite dishes and take the flavors home.
              Fast, fresh, and packed with care.
            </p>
          </div>

          <div className="service_item">
            <h3>🚚 Home Delivery</h3>
            <p>
              Get restaurant-quality meals delivered straight to your doorstep — hot and ready to eat.
            </p>
          </div>

          <div className="service_item">
            <h3>🍰 Catering Services</h3>
            <p>
              From birthdays 🎉 to weddings 💍, our catering team ensures your event is unforgettable.
            </p>
          </div>

          <div className="service_item">
            <h3>🥗 Custom Meal Plans</h3>
            <p>
              Healthy, delicious, and tailored to your dietary needs — perfect for fitness lovers 🏋️‍♂️.
            </p>
          </div>

          <div className="service_item">
            <h3>☕ Coffee & Dessert Bar</h3>
            <p>
              Relax with premium coffee, tea, and freshly baked desserts that make every visit sweeter.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
