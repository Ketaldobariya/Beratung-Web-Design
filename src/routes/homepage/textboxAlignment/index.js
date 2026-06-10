import React from "react";
import "./textboxAlignment.scss"
import rightArrow from "../../../assets/images/right-fill-arro.svg"
export default function TextboxAlignment(){
    return(
        <div className="textboxAlignment">
            <div className="container-md">
                <div className="grid">
                    <div className="grid-items">
                        <div className="icons"></div>
                        <div className="icon-text-flex">
                            <h3>12-28%</h3>
                            <p>durchschnittliche 
                                  Ersparnis 
                                  im Energieeinkauf</p>
                        </div>
                    </div>
                    <div className="grid-items">
                        <div className="icons"></div>
                        <div className="icon-text-flex">
                            <h3>100%</h3>
                            <p>unabhängige 
                                  Beratung ohne 
                                   Versorgerbindung</p>
                        </div>
                    </div>
                    <div className="grid-items">
                        <div className="icons"></div>
                        <div className="icon-text-flex">
                            <h3>&lt; 48 h</h3>
                            <p>Rückmeldung 
                                  nach 
                                  Unterlagenprüfung</p>
                        </div>
                    </div>
                    <div className="grid-items">
                        <div className="icons"></div>
                        <div className="icon-text-flex">
                            <h3>1000+</h3>
                            <p>analysierte 
                                  Geschäftsverträge 
                                   (internes Beispiel)</p>
                        </div>
                    </div>

                </div>
                <div className="text-contant">
                    <div className="left-text">
                        <p>Energiekonzepte, die Betriebe finanziell und nachhaltig stärken.</p>
                        <h2>Strategische Beschaffung, Verbrauchsoptimierung und unabhängige Beratung aus einer Hand.</h2>
                    </div>
                    <div className="right-button">
                        <div className="text">Geschäftskunde werden</div>
                        <div className="rightarro">
                            <img src={rightArrow} alt="rightArrow"/>
                        </div>
                    </div>

                </div>
                
            </div>
        </div>
    );
}