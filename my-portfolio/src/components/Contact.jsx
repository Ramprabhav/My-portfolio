import React from "react";

const Contact = () => {
  return (
    <section id="contact">
      <div className="container">
        <h2>Contact Me</h2>
       <p>
  Email:{" "}
  <a href="mailto:prabhav273209@gmail.com">
    prabhav273209@gmail.com
  </a>
</p>
        <p>
          LinkedIn:{" "}
          <a
            href="https://linkedin.com/in/ramprabhav"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/ramprabhav
          </a>
        </p>
        <p>
          GitHub:{" "}
          <a
            href="https://github.com/ramprabhav"
            target="_blank"
            rel="noreferrer"
          >
            github.com/ramprabhav
          </a>
        </p>
        <p>
         leetcode:{" "}
          <a
            href="https://leetcode.com/u/ramprabhav_sahani/"
            target="_blank"
            rel="noreferrer"
          >
            leetcode.com/ramprabhav_sahani
          </a>
        </p>
      </div>
    </section>
  );
};

export default Contact;
