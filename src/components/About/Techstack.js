import React from "react";
import { Col, Row } from "react-bootstrap";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import Node from "../../Assets/TechIcons/Node.svg";
import ReactIcon from "../../Assets/TechIcons/React.svg";
import Mongo from "../../Assets/TechIcons/Mongo.svg";
import SQL from "../../Assets/TechIcons/SQL.svg";
import Python from "../../Assets/TechIcons/Python.svg";
import Tailwind from "../../Assets/TechIcons/Tailwind.svg";
import Git from "../../Assets/TechIcons/Git.svg";
import { SiNextdotjs } from "react-icons/si";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons"><img src={Javascript} alt="" /><div>JavaScript</div></Col>
      <Col xs={4} md={2} className="tech-icons"><img src={ReactIcon} alt="" /><div>React</div></Col>
      <Col xs={4} md={2} className="tech-icons"><SiNextdotjs /><div>Next.js</div></Col>
      <Col xs={4} md={2} className="tech-icons"><img src={Node} alt="" /><div>Node</div></Col>
      <Col xs={4} md={2} className="tech-icons"><img src={Mongo} alt="" /><div>MongoDB</div></Col>
      <Col xs={4} md={2} className="tech-icons"><img src={SQL} alt="" /><div>SQL</div></Col>
      <Col xs={4} md={2} className="tech-icons"><img src={Python} alt="" /><div>Python</div></Col>
      <Col xs={4} md={2} className="tech-icons"><img src={Tailwind} alt="" /><div>Tailwind</div></Col>
      <Col xs={4} md={2} className="tech-icons"><img src={Git} alt="" /><div>Git</div></Col>
    </Row>
  );
}

export default Techstack;