import "./Contact.css"

function Contact(){
  return(
    <section id="contact" className="contact">

      <div className="contact-header">
        <h2>Contact</h2>

        <p>
          I'd love to hear from you. Feel free to reach out for opportunities or collaboration.
        </p>
      </div>

      <div className="contact-form">

        <input
          type="text"
          placeholder="Your Name"
        />

        <input
          type="email"
          placeholder="Your Email"
        />

        <input
          type="text"
          placeholder="Subject"
        />

        <textarea
          placeholder="Message"
          rows={5}
        />

        <button type="button">
          Send Message
        </button>

        <small>
          Demo Contact Form (Not Connected)
        </small>

      </div>

    </section>
  )
}

export default Contact