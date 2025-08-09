import React from "react";
import Style from "./Footer.module.css";
import { FaInstagram, FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className={Style.footer}>
      <div className={Style.footerContainer}>
        <p>You can also contact me through social media.</p>
        <div>
          <ul>
            <li>
              <a
                href="https://www.linkedin.com/in/rediet-beharu-senbeta"
                target="_blank"
                rel="noopener noreferrer"
                className={Style.footerLink}
              >
                <FaLinkedin size={30} />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Redietgc-27"
                target="_blank"
                rel="noopener noreferrer"
                className={Style.footerLink}
              >
                <FaGithub size={30} />
              </a>
            </li>
            <li>
              <a
                className={Style.footerLink}
                href="https://www.instagram.com/duuuuuuu_27"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaInstagram size={30} />
              </a>
            </li>

            <li>
              <a
                href="https://x.com/Redgc_dev"
                target="_blank"
                rel="noopener noreferrer"
                className={Style.footerLink}
              >
                <FaTwitter size={30} />
              </a>
            </li>
          </ul>
        </div>
        <div className={Style.copyright}>
          <span>Copyright </span>&copy;
          <strong> Rediet Beharu </strong>
          <span>All Rights Reserved</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
