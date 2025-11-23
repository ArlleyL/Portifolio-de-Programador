import "../styles/Skills.css";
import "../data/ContainerS"
import ContainerS from "../data/ContainerS";

function Skills(){
    return(
        <>
            <div class="container-skills">
                <h1>Hard (Skills) {"{"}</h1>
                    <div class="skills-topcs">
                    <ContainerS title={"HTML & CSS"} 
                    desc="Domínio na estruturação semânticas de páginas 
                    web  e criação de layouts responsivos, capacidade 
                    de aplicar animações, flexbox, grid e 
                    expreriência de usuário"/>

                    <ContainerS title={"JavaScript"} 
                    desc="Experiência na criação de funcionabilidades
                    dinâmicas para páginas web como manipulação
                    do DOM, consumo de APIs, tratamnetos de evento."/>

                    <ContainerS title={"React"}
                    desc="Conhecimento no gerenciamento de estado, 
                    props, Router dom, Organização de pastas e 
                    criação de componentes reutilizáveis" />

                    <ContainerS title={"Banco de Dados e SQL"}
                    desc="Compreensão de modelagem, entidades, 
                    relacionamentos e normalização. Capacidade
                    de organizar dados de forma efieciente e
                    escalável. Criação e gerenciamento de dados, incluindo 
                    modelagem básica, consultas, JOINs e organização
                    eficiente de tabelas, " />

                    <ContainerS title={"Git & Github"}
                    desc="Ultilização de versionamento para o controle
                    de código, criação e gerenciamento de branches e 
                    organização de commits." />

                    <ContainerS title={"Node JS"}
                    desc="Desenvolvimento de APIs e serviços back-end
                    utilizando JavaScript no servidor. Esperiência
                    básica com Express, rotas, middleweres e 
                    conexão com banco de dados" />

                    <ContainerS title={"UX/UI"}
                    desc="Aplicação de princípios de design centralizado no 
                    usuário estruturação de telas intuitivas e melhoria
                    de usabilidade. Criação de fluxos simples,
                    harmonização de cores, tipografia, prototipagem
                    focada na esperiência final" />

                    <ContainerS title={"Java e POO Básico"}
                    desc="Conheceimento dos fundamentos de lógica utilizando Java,
                    incluindo variáveis, operadores, estrutura de repetição e 
                    condicionais(for, while, do-while). Capacidade de criar
                    pequenos programas e o básico de Programação Orientada a
                    Objetos (POO)." />
                </div>
                <h1>{"}"}</h1>

                <h1>Soft (Skills) {"{"}</h1>
                <div class="skills-topcs">

                    <ContainerS title={"Trabalho em Equipe"}
                    desc="Gosto de colaborar e ajudar colegas, buscando
                    sempre soluções em conjuto para alcançar
                    melhores resultados" />

                    <ContainerS title={"Resolução de Problemas"}
                    desc="Analiso situações com calma e identifico caminhos
                    práticos para resolver desafios no dia a dia
                    dos projetos" />

                    <ContainerS title={"Pensamento Crítico"}
                    desc="Avalio informações e situações de forma
                    lógica para tomar decisões conscientes e
                    eficientes" />

                    <ContainerS title={"Criatividade"}
                    desc="Proponho soluções e ideias novas que ajudam 
                    a melhorar a experiência dos usuários ou
                    otimizar prossessos" />

                    <ContainerS title={"Adaptabilidade"}
                    desc="Tenho facilidade em me ajustar a mudanças,
                    aprendendo rapidamente novas ferramentas
                    e métodos quando nessário" />

                    <ContainerS title={"Organização"}
                    desc="Planejo tarefas, defino prioridades e mantenho
                    um fluxo de trabalho estruturado para evitar
                    retrabalhos" />

                </div>
                <h1>{"}"}</h1>
            </div>
        </>
    )
}
export default Skills