import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import ShowcaseCarousel from './components/ShowcaseCarousel/ShowcaseCarousel';
import Contact from './components/Contact/Contact';
import CatalogPage from './pages/CatalogPage/CatalogPage';

function HomePage() {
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/catalog" element={<CatalogPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
