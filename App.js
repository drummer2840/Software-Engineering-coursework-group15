import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"; // this should allow the website to have more than one page
import ChatBox from "./components/ChatBox";
import Gallery from "./components/Gallery";
import background from "./webpageimage/background.jpg"; // this brings in the stage curtain picture
import houdiniStamp from "./webpageimage/houdinistamp.jpg"; // this should bring in the houdini picture
import About from "./components/About"; // this will bring in the about page

function App() {
  return (
    <BrowserRouter>
      {/* this is the bar across the top of the page */}
      <div className="site-header">
        <div className="site-brand">
          <div className="app-background" style={{ backgroundImage: `url(${background})` }}></div>
        <img src={houdiniStamp} alt="Harry Houdini stamp" className="site-logo" />
        <h1 className="site-title">The Great Houdini | Interactive Experience</h1>
        </div>

        {/* these are for the links to the other pages/sections on the website*/}
        <div className="nav-links">
          <Link to="/">Chat</Link>
          <Link to="/about">About</Link>
          <Link to="/gallery">Gallery</Link>
        </div>
      </div>
      
        {/* this will decide which page to go to depending on the link clicked*/}
      <Routes>
        <Route path="/" element={<ChatBox />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App;
