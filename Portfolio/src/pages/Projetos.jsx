import "../styles/Projetos.css"
import ProjetosM from "../data/ProjetosM"

function Projetos(){
    return(
        <>
            <div class="container-projetos">
                <h1>Projetos ( ) {"{"}</h1>
                <div class="projetos">
                    <ProjetosM techs={["HTML", "CSS"]} />
                </div>
                <div class="projetos">
                    
                </div>
            </div>
        </>
    )
}
export default Projetos