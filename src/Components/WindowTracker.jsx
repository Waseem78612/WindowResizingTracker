import { useEffect, useState } from "react";

export default function WindowTracker() {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  useEffect(() => {
    function watchWindowWidth() {
      console.log("Resized");
      setWindowWidth(window.innerWidth);
    }
    window.addEventListener("resize", watchWindowWidth);
    return function () {
      console.log("Cleaning up...");
      window.removeEventListener("resize", watchWindowWidth);
    };
  }, []);
  return (
    <div>
      <h1 style={{ color: "white" }}>Window width:{windowWidth}</h1>
    </div>
  );
}
