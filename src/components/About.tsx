import profileImage from "../assets/profile2.png"
import "./About.css"

function About(){
  return(
    <section id="about" className="about">

      <div className="about-content">

        <div className="about-text">
          <h3>Hi, I'm</h3>

          <h1>Satyam Rajput</h1>

          <h2>MERN Stack Developer</h2>

          <p>
            I am a passionate MERN Stack Developer with experience building responsive and scalable web applications using MongoDB, Express.js, React and Node.js. I enjoy solving problems, learning new technologies and creating user-friendly digital experiences.
          </p>

          <a
            href="YOUR_RESUME_LINK"
            target="_blank"
            rel="noreferrer"
            className="resume-btn"
          >
            Download Resume
          </a>

        </div>

        <div className="about-image">
          <img src={profileImage} alt="Satyam Rajput"/>
        </div>

      </div>

    </section>
  )
}

export default About