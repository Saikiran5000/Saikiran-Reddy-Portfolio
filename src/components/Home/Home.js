import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import { AiFillGithub } from "react-icons/ai";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 className="heading">
                Hi There! <span className="wave">👋</span>
              </h1>

              <h1 className="heading-name">
                I'M <strong className="main-name">SAI KIRAN REDDY</strong>
              </h1>

              <div style={{ padding: 50, textAlign: "left" }}>
                <Type />
              </div>
            </Col>

            <Col md={5}>
              <img src={homeLogo} alt="home" className="img-fluid" />
            </Col>
          </Row>
        </Container>
      </Container>

      <Home2 />

      <Container>
        <Row style={{ paddingTop: 50, paddingBottom: 80 }}>
          <Col md={12} className="home-about-social">
            <h1>Find Me On</h1>
            <p>Feel free to connect with me</p>

            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/Saikiran5000"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;