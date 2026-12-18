import Hero from './Hero';
import Systems from './Systems';
import Principles from './Principles';
import Experience from './Experience';
import Stack from './Stack';
import Notes from './Notes';
import Contact from './Contact';

// The homepage reads top to bottom like a design doc: who I am and how I got here,
// the systems, the rules behind them, then the record.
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
