import "../styles/Home.css"
import { MdKeyboardDoubleArrowDown } from "react-icons/md";
import { FaHtml5, FaCss3, FaReact, FaNode, FaJava } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io5";
import { SiMysql } from "react-icons/si";
import { useRef } from "react";

function Home(){
    const destino = useRef(null);

    function downPage(){
        destino.current.scrollIntoView({
            behavior: "smooth"
        })
    }    

    return(
        <>
        <div class="container">
            <div class="container-home">
                <div class="presentation">
                    <h5>olá amigo / amiga visitante!</h5>
                    <h2>Eu sou <strong>Arlley Lopes</strong></h2>
                    <h1>Desenvolvedor Full-Stack</h1>
                </div>
                <div onClick={downPage} class="resume-icon">
                    <p>resumo</p>
                    <MdKeyboardDoubleArrowDown class="arrow-icon" />
                </div>
            </div>
            <div ref={destino} class="tecnologias">
                <h1>Tecnologias( ) {"{"} </h1>
                <div class="icons">
                    <FaHtml5 class="icon" />
                    <FaCss3 class="icon" />
                    <IoLogoJavascript class="icon" />
                    <FaReact class="icon" />
                    <SiMysql class="icon" />
                    <FaNode class="icon" />
                    <FaJava class="icon" />
                </div>
                <h1>{"}"}</h1>
            </div>
            <div class="about-resume">
                <h1>Sobre (Resumo) {"{"}</h1>
                    <div class="text">
                        <p>Eu tenho 19 anos, sou estudante de Análise e Desenvolvimento de</p>
                        <p>Sistemas, as tecnologias que domino é HTML, CSS,  JavaScript</p>
                        <p>e REACT, mas tambem sei o básico de JAVA e SQL.</p>
                    </div>
                <h1>{"}"}</h1>
            </div>
        </div>
        </>
    )
}
export default Home