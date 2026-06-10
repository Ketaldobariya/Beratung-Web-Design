import React from "react";
import "./effektiveText.scss";
import bannerimg from "../../../assets/images/banner-img-BEcvvCvU.jpg";
import downarro from "../../../assets/images/downArro img.svg";
import texticon from "../../../assets/images/text-icon.svg";
export default function EffektiveText() {
  return (
    <div className="effektiveText">
      <div className="image-text-box">
        <img className="herobanner-img" src={bannerimg} alt="bannerimg" />
        <div className="downArro">
          <img src={downarro} alt="downarro" />
        </div>
        <div className="box-alignment">
          <div className="sub-box">
            <div className="icons">
              <img src={texticon} alt="texticon" />
            </div>
            <p>
              Effektive Energiekonzepte für Betriebe – transparent, unabhängig und wirtschaftlich.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
