import React from "react";
import Style from "./Service.module.css";
import {
  FaPaintBrush,
  FaServer,
  FaDatabase,
  FaPlug,
  FaPencilRuler,
  FaTools,
} from "react-icons/fa";
import Header from "../../Components/Header/Header";
import { FaLaptopCode } from "react-icons/fa";

const Service = () => {
  const services = [
    {
      title: "Frontend Development",
      icon: <FaPaintBrush className={`${Style.icon} ${Style.color}`} />,
      description:
        "Crafting visually appealing, responsive, and user-friendly interfaces using HTML, CSS, JavaScript, React, and Bootstrap.",
    },
    {
      title: "Backend Development",
      icon: <FaServer className={`${Style.icon} ${Style.color}`} />,
      description:
        "Building powerful, secure, and scalable server-side apps with Node.js and Express.js.",
    },
    {
      title: "Database Management",
      icon: <FaDatabase className={`${Style.icon} ${Style.color}`} />,
      description:
        "Designing and managing MySQL databases to ensure reliable and structured data storage.",
    },
    {
      title: "API Integration",
      icon: <FaPlug className={`${Style.icon} ${Style.color}`} />,
      description:
        "Integrating third-party APIs and creating custom endpoints for seamless functionality.",
    },
    {
      title: "Web & Graphic Design",
      icon: <FaPencilRuler className={`${Style.icon} ${Style.color}`} />,
      description:
        "Delivering modern web layouts and custom graphics to enhance brand identity.",
    },
    {
      title: "Full-Stack Maintenance",
      icon: <FaTools className={`${Style.icon} ${Style.color}`} />,
      description:
        "Providing ongoing maintenance and updates for both frontend and backend systems.",
    },
  ];
  return (
    <section id="service" className={Style.service}>
      <Header headerText="Services I offer" icon={<FaLaptopCode size={40} />} />
      <div className={Style.servicessection}>
        <div className={Style.container}>
          <div className={Style.servicesgrid}>
            {services.map((service, index) => (
              <div key={index} className={Style.servicecard}>
                <div className={Style.iconcontainer}>{service.icon}</div>
                <h3 className={Style.iconcontainer}>{service.title}</h3>
                <p className={Style.iconcontainer}>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Service;
