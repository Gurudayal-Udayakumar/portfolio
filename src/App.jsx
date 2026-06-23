import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ShopifyWork from './components/ShopifyWork';
import TransitionZone from './components/TransitionZone';
import MernProject from './components/MernProject';
import Skills from './components/Skills';
import Contact from './components/Contact';
import './App.css';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <ShopifyWork />
      <TransitionZone />
      <MernProject />
      <Skills />
      <Contact />
    </div>
  );
}
