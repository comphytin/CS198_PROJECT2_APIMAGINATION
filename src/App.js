import Navbar from './components/Navbar';
import Home from "./pages/Home";
import Survey from "./pages/Survey";
import About from "./pages/About";
import SurveyCont from "./pages/SurveyCont";
import './App.css';
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/survey" element={<Survey />} />
        <Route path="/about" element={<About />} />
        <Route path="/surveycont" element={<SurveyCont />} />
      </Routes>

      
    </div>
  );
}

export default App;


/* 
import Navbar from './components/Navbar';
import Home from "./pages/Home";
import Survey from "./pages/Survey";
import About from "./pages/About";
import './App.css';
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/survey" element={<Survey />} />
        <Route path="/about" element={<About />} />
      </Routes>

      
    </div>
  );
}

export default App;
*/

/*
import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
*/