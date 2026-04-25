
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Services from './components/Services';
import Showcase from './components/Showcase';
import Clients from './components/Clients';
import Blog from './components/Blog';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

const Home = () => (
  <div className="bg-[#0a0a0a] text-white">
    <Navbar />
    <Hero />
    <Stats />
    <About />
    <Services />
    <Showcase />
    <Clients />
    <Blog />
    <Testimonials />
    <Contact />
    <Footer />
  </div>
);

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
