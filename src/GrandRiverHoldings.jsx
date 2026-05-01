import TopBar from './components/TopBar.jsx';
import Masthead from './components/Masthead.jsx';
import Hero from './components/Hero.jsx';
import TableOfContents from './components/TableOfContents.jsx';
import About from './components/About.jsx';
import LookFor from './components/LookFor.jsx';
import Why from './components/Why.jsx';
import Contact from './components/Contact.jsx';
import Colophon from './components/Colophon.jsx';
import styles from './GrandRiverHoldings.module.css';

export default function GrandRiverHoldings({ showRiverway = true, headlineIndex = 0 }) {
  return (
    <div className={styles.page}>
      <TopBar />
      <Masthead />
      <Hero headlineIndex={headlineIndex} />
      <TableOfContents />
      <About showRiverway={showRiverway} />
      <LookFor />
      <Why />
      <Contact />
      <Colophon />
    </div>
  );
}
