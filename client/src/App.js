import Layout from "./components/Layout/Layout";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Education from "./pages/Education/Education";
import Projects from "./pages/Projects/Projects";
import Techstack from "./pages/Techstack/Techstack";
import WorkExp from "./pages/workExp/WorkExp";
import './App.css'
import ScrollToTop from 'react-scroll-to-top';
import { useTheme } from "./context/ThemeContext";
import MobileNav from "./components/MobileNav/MobileNav";


function App() {
  const [theme] = useTheme();
  return (
    <>
     <div id={theme}>
      <MobileNav />
      <Layout />
      <div className="container">
      <About />
      <Education />
      <Techstack />
      <Projects />
      <WorkExp />
      <Contact />
      </div>
      <div className="footer pb-3 ms-3">
        <h4 className="text-center">
          Made by 👌Yubraj🫡 &copy; 2025
        </h4>
        </div>
      </div>
      <ScrollToTop smooth  
      color="white"
      style={{backgroundColor:' #138781', borderRadius :'90px' }}/>
    </>
  );
}

export default App;
