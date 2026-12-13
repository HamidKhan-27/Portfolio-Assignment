import "./Contact.css";
function Contact() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="contact-container">
          <div className="contact-heading">
            <h2>Get In Touch</h2>
            <span></span>
          </div>
          <form className="contact-form">
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Subject" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
    </>
  );
}
export default Contact;
