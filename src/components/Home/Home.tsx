import DemosTeaser from "../Demos/DemosTeaser";
import Footer from "../Footer";
import Header from "../Header";
import Hero from "../Hero";
import Portfolio from "../Portfolio";
import Projects from "../Projects";
import SideProjects from "../Projects/SideProjects";

const Home = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Projects />
      <SideProjects />
      <DemosTeaser />
      <Portfolio />
      <Footer />
    </div>
  );
};

export default Home;
