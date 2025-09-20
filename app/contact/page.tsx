// app/contact/page.tsx


export default function ContactPage() {
    return (
      <section>
        <h2>Contact Me</h2>
        <p>
          I’d love to hear from you! Whether it’s a project idea, collaboration,
          or just to say hi — feel free to reach out.
        </p>
        <br/>
        <p>
        <a href="mailto:luis@wallacesonline.com" style={{ color: "white" }}>
        <img
            src="/Email-logo.png"
            alt="LinkedIn"
            style={{width: "120px",height:"90px", display: "incline-block"}}
            /></a>
        <a
            href="https://www.linkedin.com/in/luis-wallace-5a3697258?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3B4xMRH3iTRCacvFb%2BmDuT4A%3D%3De"
            target="_blank"
            rel="noopener noreferrer"
        >
            <img
            src="/Linked-In-Logo.png"
            alt="LinkedIn"
            style={{width: "90px",height:"90px", display: "incline-block", marginLeft: "100px"}}
            />
        </a>
        </p>
      </section>
    );
  }
  