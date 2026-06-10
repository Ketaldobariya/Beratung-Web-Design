import React from "react";
import "./unserteam.scss";
import card1 from "../../../assets/images/Unser 1.jpg";
import card2 from "../../../assets/images/Unser 2.png";
import card3 from "../../../assets/images/Unser 3.jpg";
import rightarro from "../../../assets/images/right-box-arro.png";
import leftarro from "../../../assets/images/left-box arro.svg";
export default function Unserteam() {
  return (
    <div className="userteam">
      <div className="container">
        <div className="section-title">
          <p>Unser Team</p>
          <h2>
            Expert:innen für professionelles Energiemanagement. <br />
            Wir verbinden Markterfahrung, technische Kenntnisse und unabhängige
            Beratung.
          </h2>
        </div>

        <div className="web-view">
          <div className="left-aro">
            <img src={leftarro} alt="leftarro" />
          </div>
          <div className="right-aro">
            <img src={rightarro} alt="rightarro" />
          </div>
          <div className="cards">
            <div className="card1">
              <div className="icons">
                <img src={card1} alt="card1" />
              </div>
              <div className="card-text">
                <p>Müjgan Metin</p>
                <span>Backoffice</span>
              </div>
            </div>
            <div className="card1">
              <div className="icons">
                <img src={card2} alt="card2" />
              </div>
              <div className="card-text">
                <p>Nilay Metin</p>
                <span>Geschäftsführung & Energieberatung</span>
              </div>
            </div>
            <div className="card1">
              <div className="icons">
                <img src={card3} alt="card3" />
              </div>
              <div className="card-text">
                <p>Energie-Experte Nord</p>
                <span>Tarif- & Verbrauchsanalyse</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
