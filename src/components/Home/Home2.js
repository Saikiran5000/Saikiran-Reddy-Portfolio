import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.svg";
import Tilt from "react-parallax-tilt";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple">INTRODUCE</span> MYSELF
            </h1>

            <p className="home-about-body">
              I am a <b className="purple">Full Stack Developer</b> with 1+ year
              experience building scalable web applications and secure
              authentication systems.
              <br /><br />

              I specialize in creating responsive user interfaces using{" "}
              <b className="purple">React.js, Next.js and Tailwind CSS</b> and
              developing REST APIs with <b className="purple">Node.js & Express</b>.
              <br /><br />

              My core tech stack includes{" "}
              <b className="purple">MongoDB, MySQL, SQL, JavaScript and Python</b>,
              and I enjoy optimizing performance and solving real-world problems.
              <br /><br />

              I also have knowledge of <b className="purple">VAPT and OWASP security practices</b>,
              which helps me build more secure and production-ready applications.
            </p>
          </Col>

          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;