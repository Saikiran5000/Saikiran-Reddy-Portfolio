import React from "react";
import { Container, Row, Button } from "react-bootstrap";
import pdf from "../../Assets/Projects/resume.pdf";

function ResumeNew() {
  return (
    <Container fluid className="resume-section">

      <Row style={{ justifyContent: "center", paddingTop: "180px" }}>
        <h1 className="project-heading">
          Download My <strong className="purple">Resume</strong>
        </h1>
      </Row>

      <Row style={{ justifyContent: "center", paddingTop: "40px" }}>
        <Button
          variant="primary"
          href={pdf}
          target="_blank"
          download
          style={{
            padding: "15px 35px",
            fontSize: "20px",
            borderRadius: "12px"
          }}
        >
          Download Resume
        </Button>
      </Row>

    </Container>
  );
}

export default ResumeNew;