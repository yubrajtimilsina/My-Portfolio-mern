import React from "react";
import { useTheme } from "../../context/ThemeContext";
import "./home.css";
import { Typewriter } from "react-simple-typewriter";
import Resume from "../../assets/images/docs/Resume.pdf";
import { IoIosMoon } from "react-icons/io";
import { IoSunny } from "react-icons/io5";
import { motion } from "framer-motion";

const Home = () => {
  const [theme, setTheme] = useTheme();

  // Handle theme toggle
  const handleTheme = () => {
    setTheme((prevState) => (prevState === "light" ? "dark" : "light"));
  };

  return (
    <>
      <div className="container-fluid home-container" id="home">
        <div className="theme-btn" onClick={handleTheme}>
          {theme === "light" ? (
            <IoIosMoon size={25} />
          ) : (
            <IoSunny size={25} />
          )}
        </div>
        <div className="container home-content">
          <motion.div
            initial={{ x: "100vw" }} // Start from the right
            animate={{ x: 0 }} // Move to the center
            transition={{ type: "spring", stiffness: 50, damping: 15 }}
          >
            <h2>Hi 👋 I'm a</h2>
            <h1>
              <Typewriter
                words={[
                  "Web Developer !",
                  "UI/UX Designer !",
                  "Graphic Designer !",
                  "MERN Stack Developer !",
                ]}
                loop={true}
                cursor
                cursorStyle="|"
                typeSpeed={120}
                deleteSpeed={80}
                delaySpeed={1000}
              />
            </h1>
          </motion.div>
          <div className="home-buttons">
    <a
      href="https://api.whatsapp.com/send?phone=9819199772"
      rel="noreferrer"
      target="_blank"
    >
      <motion.button
        className="btn btn-hire"
        initial={{ x: "100vw" }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 50, damping: 15 }}
      >
        Hire Me
      </motion.button>
    </a>
            <motion.a
              className="btn btn-cv"
              href={Resume}
              download="Yubraj_Resume.pdf"
              initial={{ x: "100vw" }}
              animate={{ x: 0 }}
              transition={{ type: "spring", stiffness: 50, damping: 15 }}
            >
              My Resume
            </motion.a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
