import Navbar from './components/Navbar';
import './App.css'
import Home from './components/Home';
import Visarequirement from './components/Visarequirement';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';



function App() {


  return (
    <>
      <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/visa-requirement" element={<Visarequirement />} />
      </Routes>
    </Router>
    </>
  )
}

export default App
