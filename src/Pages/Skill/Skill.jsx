import React from "react";
import { BsInfoCircleFill } from "react-icons/bs";
import Header from "../../Components/Header/Header";
import Style from "./Skill.module.css";

const Skill = () => {
  return (
    <section id="skill" className={Style.skills}>
      <Header headerText="My Skills" icon={<BsInfoCircleFill size={40} />} />
      <div className={Style.skills_icons}>
        <div className={Style.skill}>
          <i className="devicon-html5-plain colored"></i>
          <p>HTML5</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-css3-plain colored"></i>
          <p>CSS3</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-javascript-plain colored"></i>
          <p>JavaScript</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-react-original colored"></i>
          <p>React</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-nodejs-plain colored"></i>
          <p>Nodejs</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-mysql-plain colored"></i>
          <p>MySQL</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-python-plain colored"></i>
          <p>Python</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-express-original colored"></i>
          <p>Express.js</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-bootstrap-plain colored"></i>
          <p>Bootstrap</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-jquery-plain colored"></i>
          <p>jQuery</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-wordpress-plain colored"></i>
          <p>WordPress</p>
        </div>
        <div className={Style.skill}>
          <i className="devicon-firebase-plain colored"></i>
          <p>Firebase</p>
        </div>
      </div>
    </section>
  );
};

export default Skill;
