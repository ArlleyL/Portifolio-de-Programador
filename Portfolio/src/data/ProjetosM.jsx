import "./ProjetosM.css"

function ProjetosM({img, techs, title, desc}){
    return (
        <>
        <div class="body-projetos">
            <div class="container-ProjetosM">
                <div class="img-class">
                    <img class="img-projeto" src={img} alt={title} />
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
                            <button>ver projeto</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}
export default ProjetosM