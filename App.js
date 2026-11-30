import "./App.css";
import ChatBox from "./components/ChatBox";
import houdiniStamp from "./webpageimage/houdinistamp.jpg"; // this should bring in the houdini picture

function App() {
  return (
    <div>
      {/* this is the bar across the top of the page */}
      <div className="site-header">
        <img src={houdiniStamp} alt="Harry Houdini stamp" className="site-logo" />
        <h1 className="site-title">The Great Houdini | Interactive Experience</h1>

        </div>
      
      <ChatBox />
    </div>
  );
}

export default App;