import React from "react";
import "./uber.scss";
import arro from "../../../assets/images/white-fill-arro.svg"
import rightimg from "../../../assets/images/uber-right.png"
export default function Uber() {
    return(
        <div className="uber">
            <div className="container-md2">
                <div className="section-header-alignment">
                    <div className="left-alignment">
                        <p>01</p>
                        <h2>Über uns</h2>
                    </div>
                    <span>2025</span>
                </div>
                <div className="grid">
                    <div className="grid-items">
                        <p>Niluenergy Business steht für unabhängige Energieberatung, die Unternehmen dabei unterstützt, ihre Energiekosten zu senken und nachhaltiger zu wirtschaften.</p>
                        <p>Wir entwickeln individuelle Strategien für den Energieeinkauf, prüfen Verträge, analysieren Verbrauchsdaten und begleiten Investitionen in erneuerbare Lösungen wie Photovoltaik, Effizienzmaßnahmen und Energiemanagement.</p>
                        <p>Anstelle wechselnder Ansprechpartner bekommst du eine feste Betreuung, die deine Prozesse versteht und Entscheidungen transparent vorbereitet.</p>
                        <p>Unser Ziel:</p>
                        <p>planbare Kosten, moderne Energiekonzepte und ein zukunftssicherer Betrieb.</p>
                        <div className="line"></div>
                        <div className="btn">
                            <div className="text">kostenlose Energieanalyse anfordern</div>
                            <div className="icon">
                                <img src={arro} alt="arro"/>
                            </div>
                        </div>
                    </div>
                    <div className="right-img">
                        <img src={rightimg} alt="rightimg"/>
                    </div>
                </div>
            </div>

        </div>
    );
}