import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

import project1 from "../../Assets/Projects/chatify.png";
import project2 from "../../Assets/Projects/codeEditor.png";
import project3 from "../../Assets/Projects/blog.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Projects</strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are some projects I have built recently.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          
          {/* Banking App */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={project1}
              isBlog={false}
              title="Banking Application"
              description="Secure banking application with authentication and transaction management."
              ghLink="https://github.com/Saikiran5000/Bank-Transaction.git"
            />
          </Col>

          {/* Video Upload */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={project2}
              isBlog={false}
              title="Video Upload Platform"
              description="Full stack MERN platform with login/signup, video upload and playback."
              ghLink="https://github.com/Saikiran5000/video-upload-mern.git"
            />
          </Col>

          {/* Todo */}
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={project3}
              isBlog={false}
              title="To-Do Application"
              description="Task management app with CRUD operations and responsive UI."
              ghLink="https://github.com/Saikiran5000/TODO-LIST-1.git"
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;