import React from "react";
import './navbar.css';
import { useEffect, useState } from "react";



function Navbar(){
    
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        window.addEventListener("scroll", (scroll) =>{
            if(window.scrollY > 0){
                setScrolled(true);
            } else {
                setScrolled(false);
            }    
        });
    });

    
    return (
        <div className="navBarBox">
            <div id="bar" className={`navbar ${scrolled ? "navbarVisible" : "navbarInvisible"}`}>
                <div className="navbarRow">
                    <ul>Inicio</ul>
                    <ul>Serviços</ul>
                    <ul>Produtos</ul>
                    <ul>Contato</ul>

                </div>
            </div>
        </div>
    )
} export default Navbar;