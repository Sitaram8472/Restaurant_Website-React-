import "./App.css";
import HeaderSection from "./Components/HeaderSection/Header";
import Gallery from "./Components/GallerySection/Gallery";
import Pizza from "./Components/PizzaSection/Pizza";
import TacoSection from "./Components/TacoSection/Taco";
import Home from "./Components/HomeSection/Home";
import Footer from "./Components/footerSection/Footer";
import About from "./Components/AboutSection/About";
import Service from "./Components/ServiceSection/Service";
import Contact from "./Components/ContactSection/Contact";

function App() {
  return (
    <div>
      <HeaderSection />
      <Home />
      <About />
      <Pizza />
      <TacoSection />
      <Service />
      <Contact />
      <Footer />

      {/* <Gallery/> */}
    </div>
  );
}

export default App;
