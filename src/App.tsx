import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import ShowcaseCarousel from './components/ShowcaseCarousel/ShowcaseCarousel';
import Contact from './components/Contact/Contact';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <ShowcaseCarousel />
      </main>
      <Contact />
    </>
  );
}

export default App;
