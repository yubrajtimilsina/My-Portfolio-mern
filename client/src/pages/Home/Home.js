import React from "react";
import { motion } from "framer-motion";
import { IoIosMoon } from "react-icons/io";
import { IoSunny } from "react-icons/io5";
import { FaArrowDown, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { Typewriter } from "react-simple-typewriter";
import { useTheme } from "../../context/ThemeContext";
import Resume from "../../assets/images/docs/Resume.pdf";
import ProfilePic from "../../images/yubraj.jpg";
import "./home.css";

const Home = () => {
  const [theme, setTheme] = useTheme();
  const isDark = theme === "dark";

  return (
    <section className="home-container" id="home" aria-labelledby="home-title">
      <button
        className="theme-btn"
        type="button"
        aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
        title={`Switch to ${isDark ? "light" : "dark"} theme`}
        onClick={() => setTheme(isDark ? "light" : "dark")}
      >
        {isDark ? <IoSunny size={22} /> : <IoIosMoon size={22} />}
      </button>

      <div className="home-content">
        <motion.div
          className="home-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="home-eyebrow"><span /> CSIT Passout student · Full-stack developer</p>
          <h1 id="home-title">
            Hi, I’m <span>Yubraj Timilsina</span>
          </h1>
          <p className="home-role">
            I build <span className="typewriter-text">
              <Typewriter
                words={["web applications", "thoughtful interfaces", "MERN stack projects"]}
                loop
                cursor
                cursorStyle="|"
                typeSpeed={70}
                deleteSpeed={45}
                delaySpeed={1500}
              />
            </span>
          </p>
          <p className="home-summary">
            I enjoy turning ideas into responsive, useful experiences with modern
            web technologies.
          </p>
          <div className="home-buttons">
            <a className="btn btn-hire" href="#contact">Let’s talk</a>
            <a className="btn btn-cv" href={Resume} download="Yubraj_Resume.pdf">
              Download résumé
            </a>
          </div>
          <div className="home-social-links" aria-label="Social profiles">
            <a
              href="https://github.com/yubrajtimilsina"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/yubraj-timilsina-7839352b4/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="home-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="home-visual-orbit" />
          <img src={ProfilePic} alt="Yubraj Timilsina" />
          <div className="home-visual-note">
            <strong>Curious by nature.</strong>
            <span>Building one project at a time.</span>
          </div>
        </motion.div>
      </div>

      <a className="home-scroll-link" href="#about">
        <FaArrowDown aria-hidden="true" />
        <span>Explore my work</span>
      </a>
    </section>
  );
};

export default Home;
