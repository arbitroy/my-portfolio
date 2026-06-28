import Hero from '../content/Hero';
import AboutMe from '../content/AboutMe';
import FavProjects from '../content/FavProjects';
import CurrentTimeLineExp from '../content/CurrentTimeLineExp';
import ContactMe from '../content/ContactMe';
import SkillsBento from './SkillsBento';

const HomeSection = () => {
  return (
    <>
      <Hero />
      <AboutMe />
      <FavProjects />
      <SkillsBento />
      <CurrentTimeLineExp />
      <ContactMe />
    </>
  );
};

export default HomeSection;
