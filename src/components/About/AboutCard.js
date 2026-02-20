import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">

          <p style={{ textAlign: "justify" }}>
            Hi everyone! I’m <span className="purple">Sai Kiran</span> from India.
            <br /><br />

            I am a <span className="purple">Full Stack Developer</span> with
            experience building scalable web applications and secure systems.
            <br /><br />

            Apart from coding, I enjoy:
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> Learning new technologies
            </li>
            <li className="about-activity">
              <ImPointRight /> Building real-world projects
            </li>
            <li className="about-activity">
              <ImPointRight /> Exploring cybersecurity concepts
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Keep building and keep improving 🚀"
          </p>

          <footer className="blockquote-footer">Sai</footer>

        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;