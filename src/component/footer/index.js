import React from "react";
import "./footer.scss"
import footerlogo from "../../assets/logo/footer-logo.svg"
import instagram from "../../assets/images/instagram.svg"
import linkedin from "../../assets/images/linkedin.svg"
export default function Footer() {
    return(
        <footer>
        <div className="container">
            <div className="grid">
                <div className="footer-logo">
                    <div className="logo">
                        <img src={footerlogo} alt="footerlogo"/>
                    </div>
                </div>
                <div className="all-content-alignment">
                    <div className="first">
                        <p>Niluenergy <br/> eine Marke der</p>
                        <p>NILUSALES GmbH <br/> Lichtenhainer Str. 26 <br/> 28205 Bremen</p>
                        <a href="#">+49 152 04000666</a>
                        <a href="#">info@nilusales.de</a>
                        <div className="social-link">
                            <a href="#">
                                <img src={instagram} alt="instagram"/>
                            </a>
                            <a href="#">
                                <img src={linkedin} alt="linkedin"/>
                            </a>
                        </div>
                    </div>
                    <div className="center">
                        <a href="#">Energielösungen für <b>Privatkunden</b></a>
                        <a href="#">Energielösungen für <b>Geschäftskunden</b></a>
                    </div>
                    <div className="center">
                        <a>Karriere</a>
                        <a>Kontakt</a>
                        <a>Impressum</a>
                        <a>Datenschutz</a>
                        <a>Cookie-Einstellungen</a>
                    </div> 
                </div>
            </div>
            <div className="grid-right">
                <p>Copyright 2025 - JESAM Consulting GmbH</p>
            </div>
        </div>
        </footer>
    );
}