import React, { useRef, useState } from "react";
import "./leistungen.scss";
import rightarro from "../../../assets/images/right-grey-arro.png";
import leftarro from "../../../assets/images/left-grey-arro.png";
import card1 from "../../../assets/images/leistungcard1.svg";
import card2 from "../../../assets/images/leistungcard2.svg";
import card3 from "../../../assets/images/card3.svg";
import arroright from "../../../assets/images/right-fill-arro.svg";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation } from "swiper/modules";
export default function Leistungen() {
  return (
    <div className="leistungen">
      <div className="container-md3">
        <div className="text">
          <span>Leistungen</span>
          <h2>
            Wir helfen dir dabei, Energiekosten zu senken und dein Zuhause fit
            für die Zukunft zu machen.
          </h2>
        </div>
        <div className="web-view">
          <div className="left-aro">
            <img src={leftarro} alt="leftarro" />
          </div>
          <div className="right-aro">
            <img src={rightarro} alt="rightarro" />
          </div>
          <Swiper
            slidesPerView={3}
            spaceBetween={20}
            navigation={true}
            modules={[Navigation]}
            className="mySwiper"
          >
            <div className="cards">
                <SwiperSlide className="card1">
                  <div className="icons">
                    <img src={card1} alt="card1" />
                  </div>
                  <div className="card-text">
                    <h3>Kostenlose Vertragsprüfung</h3>
                    <p className="card-paragraph">
                      Direkter Zugang zur Energiebörse, Nutzung von
                      Marktvolatilität, strukturierte Beschaffung und volle
                      Transparenz über Preisentwicklungen.
                    </p>
                    <div className="text-btn">
                      <span>Energieeinkauf optimieren</span>
                      <img src={arroright} alt="arroright" />
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="card1">
                  <div className="icons">
                    <img src={card2} alt="card2" />
                  </div>
                  <div className="card-text">
                    <h3>Energieeffizienz & Audits</h3>
                    <p className="paragraph3">
                      Wir identifizieren Einsparpotenziale, begleiten Audits
                      nach DIN und prüfen staatliche Zuschüsse, mit denen
                      Unternehmen je kWh mehrere Cent zurückerhalten können.
                      (DIN konform)
                    </p>
                    <div className="text-btn">
                      <span>Audit prüfen lassen</span>
                      <img src={arroright} alt="arroright" />
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="card1">
                  <div className="icons">
                    <img src={card3} alt="card3" />
                  </div>
                  <div className="card-text">
                    <h3>P2P-Strom & erneuerbare Lösungen</h3>
                    <p className="card-paragraph>">
                      Direkte Strombezüge von regionalen Energieproduzenten,
                      PV-Einbindung, Lastmanagement und nachhaltige Strategien
                      für langfristige Kostenvorteile.
                    </p>
                    <div className="text-btn">
                      <span>Lösungen entdecken</span>
                      <img src={arroright} alt="arroright" />
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="card1">
                  <div className="icons">
                    <img src={card3} alt="card3" />
                  </div>
                  <div className="card-text">
                    <h3>P2P-Strom & erneuerbare Lösungen</h3>
                    <p className="card-paragraph>">
                      Direkte Strombezüge von regionalen Energieproduzenten,
                      PV-Einbindung, Lastmanagement und nachhaltige Strategien
                      für langfristige Kostenvorteile.
                    </p>
                    <div className="text-btn">
                      <span>Lösungen entdecken</span>
                      <img src={arroright} alt="arroright" />
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="card1">
                  <div className="icons">
                    <img src={card3} alt="card3" />
                  </div>
                  <div className="card-text">
                    <h3>P2P-Strom & erneuerbare Lösungen</h3>
                    <p className="card-paragraph>">
                      Direkte Strombezüge von regionalen Energieproduzenten,
                      PV-Einbindung, Lastmanagement und nachhaltige Strategien
                      für langfristige Kostenvorteile.
                    </p>
                    <div className="text-btn">
                      <span>Lösungen entdecken</span>
                      <img src={arroright} alt="arroright" />
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="card1">
                  <div className="icons">
                    <img src={card3} alt="card3" />
                  </div>
                  <div className="card-text">
                    <h3>P2P-Strom & erneuerbare Lösungen</h3>
                    <p className="card-paragraph>">
                      Direkte Strombezüge von regionalen Energieproduzenten,
                      PV-Einbindung, Lastmanagement und nachhaltige Strategien
                      für langfristige Kostenvorteile.
                    </p>
                    <div className="text-btn">
                      <span>Lösungen entdecken</span>
                      <img src={arroright} alt="arroright" />
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="card1">
                  <div className="icons">
                    <img src={card3} alt="card3" />
                  </div>
                  <div className="card-text">
                    <h3>P2P-Strom & erneuerbare Lösungen</h3>
                    <p className="card-paragraph>">
                      Direkte Strombezüge von regionalen Energieproduzenten,
                      PV-Einbindung, Lastmanagement und nachhaltige Strategien
                      für langfristige Kostenvorteile.
                    </p>
                    <div className="text-btn">
                      <span>Lösungen entdecken</span>
                      <img src={arroright} alt="arroright" />
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide className="card1">
                  <div className="icons">
                    <img src={card3} alt="card3" />
                  </div>
                  <div className="card-text">
                    <h3>P2P-Strom & erneuerbare Lösungen</h3>
                    <p className="card-paragraph>">
                      Direkte Strombezüge von regionalen Energieproduzenten,
                      PV-Einbindung, Lastmanagement und nachhaltige Strategien
                      für langfristige Kostenvorteile.
                    </p>
                    <div className="text-btn">
                      <span>Lösungen entdecken</span>
                      <img src={arroright} alt="arroright" />
                    </div>
                  </div>
                </SwiperSlide>
            </div>
          </Swiper>
        </div>
      </div>
    </div>
  );
}
