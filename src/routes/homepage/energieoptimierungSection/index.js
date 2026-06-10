import React from "react";
import "./energieoptimierungSection.scss"
import privatimg from "../../../assets/images/privat-.svg"
import textsvg from "../../../assets/images/text-img.svg"
export default function EnergieoptimierungSection() {
  return (
    <div className="EnergieoptimierungSection">
        <div className="hero-banner-design">
            <div className="privat-icon">
                <img src={privatimg} alt="privatimg"/>
            </div>
            <div className="container-md">
                <div className="text">
                    <h1>Energieoptimierung für Unternehmen</h1>
                    <p>Individuelle Strom- und Gasstrategien, Einkauf über die Energiebörse und Beratung zu Effizienz & Förderung</p>
                </div>
            </div>
        </div>
        <div className="text-image">
            <img src={textsvg} alt="textsvg"/>
        </div>
      
    </div>
  );
}