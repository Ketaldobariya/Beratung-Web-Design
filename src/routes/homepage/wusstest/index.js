import React from "react";
import "./wusstest.scss"
import Arrow from "../../../assets/images/right-fill-arro.svg"
import rightArro from "../../../assets/images/right-top-black-arro.svg"
export default function Wusstest() {
    return(
        <div className="Wusstest">
            <div className="container">
                <div className="grid">
                    <div className="left-element">
                        <p>Wusstest du?</p>
                        <h2>Fakten, die Unternehmen beim Energiemanagement weiterbringen.</h2>
                        <div className="btn-style">
                            <div className="text-btn">Geschäftskunde werden</div>
                            <div className="arro">
                                <img src={Arrow} alt="Arrow"/>
                            </div>
                        </div>
                    </div>
                    <div className="right-element">
                        <div className="white-box ">
                            <div className="box-alignment">
                                <h3>Wusstest du, dass…</h3>
                                <div className="icon">
                                    <img src={rightArro} alt="rightArro"/>
                                </div>
                            </div>
                            <div className="hidden">
                                <p> …Unternehmen über strukturierte Beschaffung jährlich vier- bis fünfstellige Beträge sparen können?</p>
                            </div>
                        </div>
                        <div className="white-box ">
                            <div className="box-alignment">
                                <h3>Wusstest du, dass…</h3>
                                <div className="icon">
                                    <img src={rightArro} alt="rightArro"/>
                                </div>
                            </div>
                            <div className="hidden">
                                <p> …bis zu 40 % staatliche Zuschüsse für Effizienzmaßnahmen möglich sind?</p>
                            </div>
                        </div>
                        <div className="white-box ">
                            <div className="box-alignment">
                                <h3>Wusstest du, dass…</h3>
                                <div className="icon">
                                    <img src={rightArro} alt="rightArro"/>
                                </div>
                            </div>
                            <div className="hidden">
                                <p>…viele Firmen unnötig hohe Arbeitspreise zahlen, weil Verträge nie angepasst wurden?</p>
                            </div>
                        </div>
                        <div className="white-box box-last">
                            <div className="box-alignment">
                                <h3>Wusstest du, dass…</h3>
                                <div className="icon">
                                    <img src={rightArro} alt="rightArro"/>
                                </div>
                            </div>
                            <div className="hidden">
                                <p> …PV-Eigenstrom Gewerbekunden oft 20–50 % günstiger kommt als Normalstrom?</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}