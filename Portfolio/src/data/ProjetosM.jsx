import "./ProjetosM.css"

function ProjetosM({img, techs, title, desc, see}){
    return (
        <>
        <div class="body-projetos">
            <div class="container-ProjetosM">
                <div class="img-class">
                    <img class="img-projeto" src={"/img/"+img} alt={title} width={"20px"}/>
                </div>
                <div class="content-projeto">
                    <div class="tecnoligia">
                        {techs.map((tech, index) =>(
                            <span key={index} style={{backgroundColor: "#dbdbdbff"}} class="tec">
                                {tech.toUpperCase()}
                            </span>
                        ))}
                    </div>
                    <div class="content-p">
                        <h1>{title}</h1>
                        <div class="desc" id="desc">
                            <p>{desc}</p>
                            <a class="link-projeto" href={see}>ver projeto</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}
export default ProjetosM