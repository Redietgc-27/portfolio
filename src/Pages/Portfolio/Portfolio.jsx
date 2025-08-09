import React, { useState } from "react";
import { FaCode } from "react-icons/fa";
import Header from "../../Components/Header/Header";
import Style from "./Portfolio.module.css";
import Evangadi from "../../assets/images/evangadi-forum.jpg";
import Amazon from "../../assets/images/amazonimage.jpg";
import Netflix from "../../assets/images/netflix.jpg";
import Apple from "../../assets/images/apple.jpg";
// import Evangadi from "../../assets/images/evangadi-forum.jpg"

const portfolioData = [
  {
    id: 2,
    name: "Evangadi Forum",
    image: Evangadi,
    link: "https://redietgc-27.github.io/Evangadi-Forum/",
    categories: [1, 3],
  },
  {
    id: 4,
    name: "Netflix Clone",
    image: Netflix,
    link: "https://redietgc-27.github.io/Netflix-Clone-2025/",
    categories: [1, 2],
  },
  {
    id: 3,
    name: "Amazon Clone",
    image: Amazon,
    link: "https://redietgc-27.github.io/Amazon-clone-2025/",
    categories: [1, 2],
  },
  {
    id: 5,
    name: "Apple",
    image: Apple,
    link: "",
    categories: [1, 2],
  },
  // {
  //   id: 2,
  //   name: "Evangadi Forum",
  //   image: ImageOne,
  // },
];
const filterData = [
  {
    filterId: 1,
    label: "All",
  },
  {
    filterId: 2,
    label: "Cloned",
  },
  {
    filterId: 3,
    label: "Real projects",
  },
];

const Portfolio = () => {
  const [filteredValue, setFilteredValue] = useState(1);
  const [hoveredValue, setHoveredValue] = useState();
  function handleFilter(currentId) {
    setFilteredValue(currentId);
  }

  const filteredItems =
    filteredValue === 1
      ? portfolioData // show all
      : portfolioData.filter((item) => item.categories.includes(filteredValue));
  function handleHover(index) {
    setHoveredValue(index);
  }

  return (
    <section id="portfolio" className={Style.Portfolio}>
      <Header headerText="My Portfolio" icon={<FaCode size={40} />} />
      <div className={Style.portfolio__content}>
        <ul className={Style.porfolioFilter}>
          {filterData?.map((item) => (
            <li
              className={item.filterId === filteredValue ? "active" : ""}
              onClick={() => handleFilter(item.filterId)}
              key={item.filterId}
            >
              {item.label}
            </li>
          ))}
        </ul>
        <div className={Style.portFolioContentCard}>
          {filteredItems?.map((item, index) => (
            <div
              className={Style.portFolioContentCardItem}
              key={item.name.trim()}
              onMouseEnter={() => handleHover(index)}
              onMouseLeave={() => handleHover(null)}
            >
              <div className={Style.imagewrapper}>
                <a href="">
                  <img src={item.image} alt="portfolio" />
                </a>
              </div>
              <div className={Style.overlay}>
                {index === hoveredValue && (
                  <div>
                    <p>{item.name}</p>
                    <button onClick={() => window.open(item.link, "_blank")}>
                      Visit Site
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
