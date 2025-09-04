import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './componenets/Home';
import Gallery from './componenets/Gallery';
import Contact from './componenets/Contact';
import About from './componenets/About';
import Navbar from './componenets/NavBar';

function App() {
  return (
    <Router>
      <Navbar />
      <div className='container'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
