
import { useState } from "react";

function Contact() {

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {

    e.preventDefault();

    setSubmitted(true);

  };

  return (

    <div className="content-page contact-page">

      <h1>Contact Us</h1>

      <p>
        Have any questions or suggestions?
        Feel free to contact us.
      </p>

      <form onSubmit={handleSubmit}>

        <div className="form-group">

          <label htmlFor="name">Name</label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            required
          />

        </div>

        <div className="form-group">

          <label htmlFor="email">Email</label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            required
          />

        </div>

        <div className="form-group">

          <label htmlFor="message">Message</label>

          <textarea
            id="message"
            name="message"
            rows="5"
            placeholder="Write your message"
            required
          />

        </div>

        <button type="submit" className="submit-btn">
          Send Message
        </button>

      </form>

      {submitted && (
        <p className="success-message">
          Thank you! Your message has been submitted.
        </p>
      )}

    </div>

  );

}

export default Contact;
