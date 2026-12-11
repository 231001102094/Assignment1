
import React from "react";
import "./App.css";

function Header() {
  return (
    <header>
      <h1>My Portfolio</h1>
      <p>Welcome to My Personal Website</p>
    </header>
  );
}

function Navbar() {
  return (
    <nav>
      <a href="#about">About</a>
      <a href="#education">Education</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

function About() {
  return (
    <section id="about">
      <h2>About Me</h2>
      <p>
        Hello! I am a BCA student interested in
        programming, web development and technology.
        I enjoy learning new skills and creating projects.
      </p>
    </section>
  );
}

function Education() {
  return (
    <section id="education">
      <h2>Education</h2>
      <p>Bachelor of Computer Applications (BCA)</p>
      <p>Techno India University</p>
      <p>Graduation Year: 2027</p>
    </section>
  );
}

function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Python"];

  return (
    <section id="skills">
      <h2>My Skills</h2>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <p>Email: example@gmail.com</p>
      <p>Phone: +91 9876543210</p>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <p>© 2026 My Portfolio. All Rights Reserved.</p>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <Navbar />
      <About />
      <Education />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
