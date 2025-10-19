import './home.css';

function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <p>
        I’d love to connect! Whether you have a question, a project idea, or just want to say hi — feel free to reach out.
      </p>

      <div className="contact-container">
        <div className="contact-info">
          <p>
            <b>Email:</b>{' '}
            <a
              href="mailto:krishnashanmugam9159@gmail.com?subject=Contact%20from%20Portfolio&body=Hi%20Santhanakrishnan,"
              target="_blank"
              rel="noopener noreferrer"
            >
              krishnashanmugam9159@gmail.com
            </a>
          </p>

          <p>
            <b>LinkedIn:</b>{' '}
            <a
              href="https://www.linkedin.com/in/santhanakrishnan-s-b19459275/"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com
            </a>
          </p>

         
        </div>

        <div className="contact-actions">
          <button
            className="email-button"
            onClick={() => {
              window.open(
                'mailto:krishnashanmugam9159@gmail.com?subject=Contact%20from%20Portfolio&body=Hi%20Santhanakrishnan,',
                '_blank'
              );
            }}
          >
            📧 Send Email
          </button>
        </div>
      </div>
    </section>
  );
}

export default Contact;
