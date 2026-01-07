document.addEventListener('DOMContentLoaded', () => {
    const hardSkills = [
        {title: "HTML E CSS", desc: `Domínio na estruturação semânticas de páginas web e criação de layouts 
        responsivos, capacidade de aplicar animações, flexbox, grid e expreriência de usuário`},
        {title: "JavaScript", desc: `Experiência na criação de funcionabilidades dinâmicas para páginas web como manipulação
        do DOM, consumo de APIs, tratamnetos de evento.`},

        {title: "Git & Github", desc: `Ultilização de versionamento para o controle
        de código, criação e gerenciamento de branches e organização de commits.`},

        {title: "REACT", desc: `Conhecimento no gerenciamento de estado, 
        props, Router dom, Organização de pastas e criação de componentes reutilizáveis`},

        {title: "UX/UI", desc: `Aplicação de princípios de design centralizado no 
        usuário estruturação de telas intuitivas e melhoria de usabilidade. Criação de fluxos simples, 
        harmonização de cores, tipografia, prototipagem focada na esperiência final`},

        {title: "Banco de dados e MySQL", desc: `Compreensão de modelagem, entidades, 
        relacionamentos e normalização, criação e gerenciamento de dados, incluindo 
        modelagem básica, consultas, JOINs e organização eficiente de tabelas em MySQL.`},

        {title: "Node.js", desc: `Desenvolvimento de APIs e serviços back-end
        utilizando JavaScript no servidor. Experiência básica com Express, rotas, middleweres e
        conexão com banco de dados`}
    ]

    const h = document.querySelector('.h');

    hardSkills.forEach(Hardskill =>{
        const Hcard = document.createElement('div');
        Hcard.className = 'h-card';
        const HScontent = `
                    <h3 class="title-skills">${Hardskill.title}</h3>
                    <p class="pskills">${Hardskill.desc}</p>
        `
        Hcard.innerHTML = HScontent
        h.appendChild(Hcard);
    })

    const softSkills = [
        {title: "Trabalho em equipe", desc: `Gosto de colaborar e ajudar colegas, buscando
        sempre soluções em conjuto para alcançar melhores resultados`},

        {title: "Resulução em problemas", desc: `Analiso situações com calma e identifico caminhos
        práticos para resolver desafios no dia a dia dos projetos`},

        {title: "Pensamento crítico", desc: `Avalio informações e situações de forma
        lógica para tomar decisões conscientes e eficientes`},

        {title: "Criatividade", desc: `Proponho soluções e ideias novas que ajudam 
        a melhorar a experiência dos usuários ou otimizar prossessos`},

        {title: "Adaptabilidade", desc: `Tenho facilidade em me ajustar a mudanças,
        aprendendo rapidamente novas ferramentas e métodos quando nessário`},

        {title: "Organização", desc: `Planejo tarefas, defino prioridades e mantenho
        um fluxo de trabalho estruturado para evitar retrabalhos`}
    ]

    const s = document.querySelector('.s')

    softSkills.forEach(Softskill =>{
        const Scard = document.createElement('div');
        Scard.className = 's-card';
        const Scontent = `
                <h3 class="title-skills">${Softskill.title}</h3>
                <p class="pskills">${Softskill.desc}</p>
        `
        Scard.innerHTML = Scontent;
        s.appendChild(Scard);
    })

    /*{img: "./img/", techs: "", title: "", 
        desc: ""}*/

    const projects = [
        {img: "./img/tela-login-visual.png", techs: "HTML, CSS, JavaScript, UX/UI", title: "Tela de Login de um site de música (Projeto Visual)", 
        desc: "site simples para iniciar os estudos de Experiência de Usuário (UX/UI), contém modo claro e escuro"},
        {img: "./img/conversor-moedas.png", techs: "HTML, CSS, JavaScript", title: "Conversor de Moedas",
        desc: "Site de converter qualquer moeda de vários países, com os dados atualizados em tempo real através de consumo de API"},
        {img: "./img/simulador-login.png", techs: "HTML, CSS, JavaScript", title: "Simulador de Login",
        desc: "O site simula um login e uma criação de conta. O projeto tem como objetivo lidar com codigos robustos"},
        {img: "./img/spotify-dashboard.png", techs: "HTML, CSS, JavaScript", title: "Replica da tela inicial do Spotify", 
        desc: "Esse site imita aparência do app de música SPOTIFY com musicas, artístas e album populares no momento em que o projeto foi feito."},
        {img: "./img/sim-copa-26.png", techs: "REACT, CSS", title: "Simulador de Copa do Mundo FIFA 2026", 
        desc: "O usuário escolhe quais seleções que estão na Copa do Mundo passam em cada fase até ser campeão do torneio"}
    ]

    const projectsBox = document.querySelector('.projects-box');

    projects.forEach(project =>{
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        const contentProject = `
                <img src="${project.img}" alt="${project.title}" class="image-project">
                <p style="font-size: small;">${project.techs}</p>
                <h2 class="title-projetc">${project.title}</h2>
                <p class="p-project">
                    ${project.desc}
                </p>
            `
        projectCard.innerHTML = contentProject;
        projectsBox.appendChild(projectCard);
    })
})