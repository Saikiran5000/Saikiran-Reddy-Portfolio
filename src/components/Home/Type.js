import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Full Stack Developer",
          "MERN Stack Developer",
          "React & Next.js Developer"
        ],
        autoStart: true,
        loop: true,
      }}
    />
  );
}

export default Type;