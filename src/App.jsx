import { useState } from "react";
import "./App.css";
import WindowTracker from "./Components/WindowTracker";

function App() {
  const [show, setSHow] = useState(true);
  function toggle() {
    setSHow((prevShow) => !prevShow);
  }
  return (
    <>
      <h1 style={{ color: "white" }}>Window Tracker</h1>
      <main className="container">
        <button
          onClick={toggle}
          style={{
            padding: "15px 25px",
            borderRadius: "50%",
            cursor: "pointer",
          }}
        >
          Toggle Window Tracker
        </button>
      </main>
      {show && <WindowTracker />}
    </>
  );
}

export default App;
