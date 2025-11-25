import "../styles/Projetos.css"
import ProjetosM from "../data/ProjetosM"

function Projetos(){
    return(
        <>
            <div class="container-projetos">
                <h1>Projetos ( ) {"{"}</h1>
                <div class="projetos">
                    <ProjetosM img={"lista-tarefas.png"} 
                    techs={["HTML", "CSS", "javacript"]} title={"Lista de Tarefas Simples"}
                    desc="primeiro e simples projeto de inserir e excluir tarefas,
                    com o objetivo de conhecer a programação com marcação 
                    estilização e lógica" />
                    
                    <ProjetosM img={"Simulador-login.png"}
                    techs={["html", "css", "javacript"]} title={"Simulador de Login"} desc="
                    Simula logins, criação e log out de conta sem integração
                    com banco de dados, esse projeto tem o objetivo a prática de lógica
                    de programação com códigos robustos"/>

                    <ProjetosM img={"conversor-moedas.png"}
                    techs={["html", "css", "javascript"]} title={"Conversor de moedas em tempo real"} desc="
                    Projeto desenvolvido para fortalecer uma experiência simples e
                    rápida ao usuário. A aplicação consume dados de uma API, permitindo
                    que o valor convertido converta em tempo real" />
                    <h1>{"}"}</h1>
                </div>
                <div class="projetos">
                    
                </div>
            </div>
        </>
    )
}
export default Projetos