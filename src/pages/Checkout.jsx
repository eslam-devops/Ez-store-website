import { useState } from "react";
import "./Checkout.css";

export default function Checkout() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => {
      setFormSubmitted(true);
    }, 800); // effet pro (simulation envoi)
  };

  const reviews = [
    {
      id: 1,
      name: "Alice Dupont",
      message: "Outstanding service, fast delivery and great quality.",
    },
    {
      id: 2,
      name: "Mohamed El Fassi",
      message: "Very professional team, highly recommended!",
    },
    {
      id: 3,
      name: "Sofia Benali",
      message: "Amazing experience, I will definitely order again.",
    },
  ];

  return (
    <section className="contact-reviews-container">
      {/* CONTACT */}
      <div className="contact-section">
        <h2>📞 Contact Our Team</h2>

        {formSubmitted ? (
          <div className="contact-success">
            <h3>Thank you!</h3>
            <p>Your message has been sent successfully.</p>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email Address" required />
            <textarea placeholder="Your Message" rows="5" />
            <button className="contact-btn">Send Message</button>
          </form>
        )}
      </div>

      {/* REVIEWS */}
      <div className="reviews-section">
        <h2>💬 Customer Reviews</h2>

        <div className="reviews-cards">
          {reviews.map((review) => (
            <div className="review-card" key={review.id}>
              <div className="review-avatar">
                {review.name.charAt(0)}
              </div>
              <h4>{review.name}</h4>
              <p>"{review.message}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
