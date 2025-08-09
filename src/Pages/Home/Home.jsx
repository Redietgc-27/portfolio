import React from "react";
import Style from "./Home.module.css";
import { ReactTyped } from "react-typed";
import { useNavigate } from "react-router-dom";
import { Animate } from "react-simple-animate";

const Home = () => {
  const navigate = useNavigate();

  const handleContactNavigate = () => {
    navigate("/contact");
  };
  return (
    <section id="home" className={Style.home}>
      <div className={Style.home__textWrapper}>
        <h1>
          Hello, I'm Rediet
          <br />
          <ReactTyped
            strings={[
              "Full-Stack web developer",
              "Back-end developer",
              "Front-end developer",
            ]}
            typeSpeed={100}
            backSpeed={150}
            loop
            // style={{ fontSize: "6rem" }}
          />
        </h1>
      </div>
      <Animate
        play
        duration={1.5}
        delay={1}
        start={{
          transform: "translateY(550px)",
        }}
        end={{
          transform: "translateX(0px)",
        }}
      >
        <div className={Style.contact}>
          <a href="#contact">
            <button>Hire Me</button>
          </a>
          <a href="../../../public/cv.html">
            <button>My Resume</button>
          </a>
        </div>
      </Animate>
    </section>
  );
};

export default Home;
