import "./ContainerS.css"

function ContainerS(props){
    return(
        <>
        <div class="component">
            <div class="container-conteinerS">
                <h3 class="h3-containerS">{props.title}</h3>
                    <p>{props.desc}</p>
            </div>
        </div>
        </>
    )
}
export default ContainerS