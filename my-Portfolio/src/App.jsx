import Navbar from "./components/Navbar";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Experience_Learning from "./sections/Experience_Learning";
import Footer from "./sections/Footer";
import Home from "./sections/Home";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Testimonials from "./sections/Testimonials";
import ParticlesBackground from "./components/ParticlesBackground";
import CustomCursor from "./components/CustomCursor";
import IntroAnimation from "./components/IntroAnimation";
import React from "react";

export default function App(){
 const [introDone,setIntroDone]=React.useState(false);

  return(
    <>

    {!introDone && <IntroAnimation onFinish={() => setIntroDone(true)} />}

      {introDone && (
 <div className="relative gradient text-white">
  <CustomCursor/>
  {/* <ParticlesBackground/> */}
  <Navbar/>
  <Home/>
  <About/>
  <Skills/>
  <Projects/>
  <Experience_Learning/>
  <Testimonials/>
  <Contact/>
  <Footer/>
 </div>
 )}
 </>
  )
}