import "./App.css";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Skill from "./Pages/Skill/Skill";
import Portfolio from "./Pages/Portfolio/Portfolio";
import Contact from "./Pages/Contact/Contact";
import Navbar from "./Components/Navbar/Navbar";
import "./App.css";
import Footer from "./Components/Footer/Footer";
import Service from "./Pages/Service/Service";

function App() {
  return (
    <div className="app">
      {/* navbar  */}

      <Navbar />

      {/* main page content  */}
      <Home />
      <About />
      <Skill />
      <Service />
      <Portfolio />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
