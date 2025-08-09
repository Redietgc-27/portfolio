import React from "react";
import Style from "./About.module.css";
import { BsInfoCircleFill } from "react-icons/bs";
import Header from "../../Components/Header/Header";
import picture from "../../assets/images/prof image.jpg";

const About = () => {
  return (
    <section id="about" className={Style.about}>
      <Header headerText="About Me" icon={<BsInfoCircleFill size={40} />} />
      <div className={Style.about__content}>
        <div className={Style.about__text}>
          <h3>Full-Stack Developer</h3>
          <p>
            I’m a passionate web developer based in Addis Ababa, Ethiopia, with
            a keen eye for detail. I love creating beautiful, functional, and
            user-friendly websites. With experience in both frontend (HTML, CSS,
            Bootstrap, JavaScript, React) and backend technologies (Node.js,
            Express.js, MySQL, API integration and routing, etc.), I focus on
            writing clean, simple, and efficient code.
          </p>
          <br />
          <br />
          <p>
            ➤My goal is to continuously grow as a developer and contribute to
            projects that make a real impact. I'm particularly interested in
            building scalable web applications and exploring new technologies.
            In addition to my technical skills, I’m a strong communicator, a
            team player, and always eager to learn and adapt in fast-paced
            environments.
          </p>
        </div>
        <div className={Style.picture}>
          <img src={picture} alt="img" />
        </div>
      </div>
    </section>
  );
};

export default About;
