import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"; // this should allow the website to have more than one page
import ChatBox from "./components/ChatBox";
import Gallery from "./components/Gallery";
import houdiniStamp from "./webpageimage/houdinistamp.jpg"; // this should bring in the houdini picture

function App() {
  return (
    <BrowserRouter>
      {/* this is the bar across the top of the page */}
      <div className="site-header">
        <div className="site-brand">
        <img src={houdiniStamp} alt="Harry Houdini stamp" className="site-logo" />
        <h1 className="site-title">The Great Houdini | Interactive Experience</h1>
        </div>

        {/* these are for the links to the other pages/sections on the website*/}
        <div className="nav-links">
          <Link to="/">Chat</Link>
          <Link to="/gallery">Gallery</Link>
        </div>
      </div>
      
        {/* this will decide which page to go to depending on the link clicked*/}
      <Routes>
        <Route path="/" element={<ChatBox />} />
        <Route path="/gallery" element={<Gallery />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App;