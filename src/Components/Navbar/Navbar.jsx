import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiX } from "react-icons/hi";
import { FaBars, FaReact } from "react-icons/fa";
import Style from "./Navbar.module.css";
import logo from "../../assets/images/transparent.png";

const data = [
  {
    label: "HOME",
    to: "#home",
  },
  {
    label: "ABOUT ME",
    to: "#about",
  },
  {
    label: "SKILL",
    to: "#skill",
  },
  {
    label: "SERVICE",
    to: "#service",
  },
  {
    label: "PORTFOLIO",
    to: "#portfolio",
  },
  {
    label: "CONTACT",
    to: "#contact",
  },
];

const Navbar = () => {
  const [toggleIcon, setToggleIcon] = useState(false);

  const handleToggleIcon = () => {
    setToggleIcon(!toggleIcon);
  };

  return (
    <div>
      <nav className={Style.navbar}>
        <div className={Style.navbar__container}>
          <a href="/" className={Style.navbar__container__logo}>
            <img src={logo} alt="logo" />
          </a>
        </div>
        <ul
          className={`${Style.navbar__container__menu} ${
            toggleIcon ? Style.navbar__container__menu_active : ""
          }`}
        >
          {data.map((item, id) => (
            <li key={id} className={Style.navbar__menu__item}>
              <a
                href={item.to}
                className={Style.navbar__menu__itemlinks}
                onClick={() => setToggleIcon(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className={Style.navicon} onClick={handleToggleIcon}>
          {toggleIcon ? <HiX size={30} /> : <FaBars size={30} />}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
