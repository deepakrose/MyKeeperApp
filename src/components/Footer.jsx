import React from "react";
import '../styles/Footer.css'

function Footer() {
    const date = new Date();
    const currentYear = date.getFullYear();
    return <div  className="footer">
        <p>CopyRight © { currentYear }</p>
    </div>
}

export default Footer;