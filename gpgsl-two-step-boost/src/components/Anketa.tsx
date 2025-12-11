import React from "react";
import "../styles/Anketa.css";

export default function Anketa() {
  const handleAnketaClick = () => {
    window.open("https://1ka.arnes.si/a/635446cc", "_blank");
  };

  return (
    <div className="anketa-container">
      <button className="anketa-button" onClick={handleAnketaClick}>
        Anketa
      </button>
    </div>
  );
}
