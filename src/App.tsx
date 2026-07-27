import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Contact from './components/Contact/Contact';

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
      </main>
      <Contact />
    </>
  );
}

export default App;
