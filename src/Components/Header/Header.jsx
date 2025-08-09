import React from "react";
import Style from "./Header.module.css";

const Header = (props) => {
  const { headerText, icon } = props;
  return (
    <div className={Style.wrapper}>
      <h2>{headerText}</h2>
      <span>{icon}</span>
    </div>
  );
};

export default Header;
