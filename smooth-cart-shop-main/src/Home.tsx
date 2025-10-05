import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { initThreeScene } from "./nova.js"; // ✅ your JS/TS file
import './homePage.css'
import { Button } from "./components/Quiz/components/ui/button.js";

const Home: React.FC = () => {
  const navigate = useNavigate();

  // 🔹 Run JS function when page loads
  useEffect(() => {
    initThreeScene();
  }, []);

  return (
    <div>
      <header>
        <h1 className="home-top">🌍 EcoVerse</h1>
      </header>
      <Button id="get-started-btn" onClick={()=> navigate("/games")}>Get Started</Button>
    </div>
  );
};

export default Home;
