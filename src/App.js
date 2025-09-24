import React, { useState, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { LanguageContext } from "./context/LanguageContext";

import Home from "./components/Home";
import About from "./components/About";
import Service from "./components/Service";
import Food from "./components/pay";
import Workers from "./components/workers";
import Contact from "./components/contact";
import Jucie from "./components/jucie";
import Alcohol from "./components/alcohol";
import Hot from "./components/hot";
import Pay from "./components/pay";
import Lunch from "./components/lunch";
import Dinner from "./components/dinner";
import Bfast from "./components/bfast";
import zdLogo from "./assets/zd.png";
import Footer from "./components/footer";

import "./App.css";

function App() {
  const [showFood, setShowFood] = useState(false);
  const [showDrinks, setShowDrinks] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false); // mobile toggle

  const { t, changeLanguage, language } = useContext(LanguageContext);

  return (
    <Router>
      <div>
        <nav className="navbar">
          <div className="logo-container">
            <img src={zdLogo} alt="Logo" className="logo" />
            <span className="hotel-name">{t("hotelName")}</span>
          </div>

          {/* Hamburger for mobile */}
          <div
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className={`nav-links ${menuOpen ? "active" : ""}`}>
            <Link to="/" onClick={() => setMenuOpen(false)}>{t("home")}</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>{t("about")}</Link>

            {/* Food dropdown */}
            <div
              className="dropdown"
              onMouseEnter={() => setShowFood(true)}
              onMouseLeave={() => setShowFood(false)}
            >
              <Link to="#" className="dropbtn">{t("food")} ▼</Link>
              {showFood && (
                <div className="dropdown-content">
                  <Link to="/bfast" onClick={() => setMenuOpen(false)}>{t("breakfast")}</Link>
                  <Link to="/lunch" onClick={() => setMenuOpen(false)}>{t("lunch")}</Link>
                  <Link to="/dinner" onClick={() => setMenuOpen(false)}>{t("dinner")}</Link>
                </div>
              )}
            </div>

            <Link to="/service" onClick={() => setMenuOpen(false)}>{t("service")}</Link>

            {/* Drinks dropdown */}
            <div
              className="dropdown"
              onMouseEnter={() => setShowDrinks(true)}
              onMouseLeave={() => setShowDrinks(false)}
            >
              <Link to="#" className="dropbtn">{t("drinks")} ▼</Link>
              {showDrinks && (
                <div className="dropdown-content">
                  <Link to="/jucie" onClick={() => setMenuOpen(false)}>{t("juice")}</Link>
                  <Link to="/alcohol" onClick={() => setMenuOpen(false)}>{t("alcohol")}</Link>
                  <Link to="/hot" onClick={() => setMenuOpen(false)}>{t("hot")}</Link>
                </div>
              )}
            </div>

            <Link to="/workers" onClick={() => setMenuOpen(false)}>{t("workers")}</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>{t("contact")}</Link>
            <Link to="/pay" onClick={() => setMenuOpen(false)}>{t("pay")}</Link>

            {/* Language toggle */}
            <div className="lang-switch">
              <button
                onClick={() => changeLanguage("en")}
                className={`lang-btn ${language === "en" ? "active" : ""}`}
              >
                English
              </button>
              <button
                onClick={() => changeLanguage("am")}
                className={`lang-btn ${language === "am" ? "active" : ""}`}
              >
                አማርኛ
              </button>
            </div>
          </div>
        </nav>

        {/* Routes */}
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Service />} />
            <Route path="/jucie" element={<Jucie />} />
            <Route path="/alcohol" element={<Alcohol />} />
            <Route path="/hot" element={<Hot />} />
            <Route path="/food" element={<Food />} />
            <Route path="/workers" element={<Workers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/pay" element={<Pay />} />
            <Route path="/bfast" element={<Bfast />} />
            <Route path="/lunch" element={<Lunch />} />
            <Route path="/dinner" element={<Dinner />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
