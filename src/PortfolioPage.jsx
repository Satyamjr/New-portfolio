import Home from './Components/Home/Home';
import About from './Components/About/About';
import Projects from './Components/Projects/Projects';
import Contact from './Components/Contact/Contact';

/**
 * Continuous single-page portfolio flow: Home -> About -> Projects -> Contact.
 */
export default function PortfolioPage() {
  return (
    <main className="space-y-10 sm:space-y-14 pb-16">
      <Home />
      <About />
      <Projects />
      <Contact />
    </main>
  );
}
