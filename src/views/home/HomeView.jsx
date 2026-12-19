import Hero from './Hero';
import Systems from './Systems';
import Principles from './Principles';
import Experience from './Experience';
import Stack from './Stack';
import Notes from './Notes';
import Contact from './Contact';

export default function HomeView() {
  return (
    <div className="home">
      <Hero />
      <Systems />
      <Principles />
      <Experience />
      <Stack />
      <Notes />
      <Contact />
    </div>
  );
}
