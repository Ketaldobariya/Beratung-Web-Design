import React from "react";
import logo from "../../assets/logo/logo.svg"
import "./header.scss"
import rightfill from "../../assets/images/right-fill-arro.svg"
export default function Header() {
    return(
        <header>
            <div className="header">
                <div className="header-alignment">
                    <div className="logo">
                        <img src={logo} alt="Logo"/>
                    </div>
                    <div className="menu-alignment">
                        <a href="#">Vertragsprüfung</a>
                        <a href="#">Energie-Lösungen</a>
                        <a href="#">Energieberatung & Förderung</a>
                        <a href="#">Über uns</a>
                        
                            <div className="button-design">
                                <div className="text">Kontakt</div>
                                <div className="arrow-icon">
                                    <img src={rightfill} alt="rightfill"/>
                                </div>
                            </div>
                        
                    </div>
                </div>
            </div>
        </header>
    );
}