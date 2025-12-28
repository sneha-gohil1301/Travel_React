
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css'
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About us';
import Destinations from './components/Destinations';
import Contact from './components/Contact';
import Travel from './components/Travel Package';
import Guides from './components/Travel guides';
import Gallery from './components/Gallery';


function App() {


  return (
    <>

      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />{/*Added Route*/}
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/travelpackage" element={<Travel />} />
          <Route path="/travelguides" element={<Guides />} />
          <Route path="Gallery" element={<Gallery />} />


        </Routes>
        <Footer />

      </BrowserRouter>
    </>
  );
}

export default App;