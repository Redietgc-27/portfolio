import React, { useRef, useState } from "react";
import { FaPhone } from "react-icons/fa";
import Header from "../../Components/Header/Header";
import Style from "./Contact.module.css";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";
import emailjs from "@emailjs/browser";
import { ClipLoader } from "react-spinners";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const form = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm("service_6uhejff", "template_6lmnisd", form.current, {
        publicKey: "-wvkXRaGAVUx8YO-8",
      })
      .then(
        () => {
          setLoading(false);
          toast.success("Message sent successfully!");
          console.log("SUCCESS!");
          setFormData({
            name: "",
            email: "",
            message: "",
          });
        },

        (error) => {
          console.log("FAILED...", error.text);
          setLoading(false);
        }
      );
  };
  return (
    <section id="contact" className={Style.contacts}>
      <Header headerText="Contact Me" icon={<FaPhone size={35} />} />
      <div className={Style.contact}>
        <div className={Style.contact_title}>
          <h1>Get in Touch</h1>
          {/* <img src="" alt="" /> */}
        </div>
        <div className={Style.contentSection}>
          <div className={Style.contactLeft}>
            <h1>Let's talk</h1>
            <p>
              Let’s build something great together. feel free to reach out
              anytime!
            </p>
            <div className={Style.contactDetails}>
              <div className={Style.contactDetail}>
                <MdEmail size={50} color="#ffdd40" />{" "}
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=redietbeharu45@gmail.com&su=Portfolio%20Inquiry&body=%20"
                >
                  <p>redietbeharu45@gmail.com</p>
                </a>
              </div>
              <div className={Style.contactDetail}>
                <MdPhone size={50} color="#ffdd40" />
                <a href="tel:+251900264422">
                  <p>+251900264422</p>
                </a>
              </div>
              <div className={Style.contactDetail}>
                <MdLocationOn size={50} color="#ffdd40" />{" "}
                <p>Addis Ababa, Ethiopia</p>
              </div>
            </div>
          </div>

          <form ref={form} onSubmit={sendEmail} className={Style.contactRight}>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              placeholder="Your Name"
              value={formData.name}
            />
            <input
              type="text"
              name="email"
              onChange={handleChange}
              placeholder="Your Email"
              value={formData.email}
            />
            <textarea
              name="message"
              rows="8"
              onChange={handleChange}
              value={formData.message}
              placeholder="your message"
              id=""
            ></textarea>
            <button type="submit" className={Style.contactSubmit}>
              {loading ? (
                <>
                  <ClipLoader size={20} color="#ffdd40" />
                  Submitting...
                </>
              ) : (
                "Submit"
              )}
            </button>
          </form>
          <ToastContainer />
        </div>
      </div>
    </section>
  );
};

export default Contact;
