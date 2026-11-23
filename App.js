import "./App.css";
import ChatBox from "./components/ChatBox";

function App() {
  return (
    <div>
      {/* this is the bar across the top of the page */}
      <div className="site-header">
        <h1 className="site-title">The Great Houdini | Interactive Experience</h1>

        </div>
      
      <ChatBox />
    </div>
  );
}

export default App;