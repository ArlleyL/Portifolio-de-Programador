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
        conexão com banco de dados`},

        {title: "Progração Orientada a Objeto com Java", desc: `Conhecimento em Classes, Abstração, Instanciamento de Objeto, 
        herança, encapsulamento, polimofismo, e Modelagem UML `}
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
        aprendendo rapidamente novas ferramentas e métodos quando necessário`},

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

    /*{img: "./img/", techs: "", title: "", github: "", url: "", 
        desc: ""}*/

    const projects = [
        {img: "./img/portfolio.png", techs: "HTLM, CSS, JavaScript", title: "Porfólio Pessoal de Programador", github: "https://github.com/ArlleyL/Portifolio-de-Programador", 
        desc: "Site para mostrar projetos feitos por mim"},
        {img: "./img/conversor-moedas.png", techs: "HTML, CSS, JavaScript", title: "Conversor de Moedas",github:"https://github.com/ArlleyL/Projetos-Pessoais/tree/main/conversor-de-moedas-com-API", url:"https://clever-zabaione-4e5e0f.netlify.app/",
        desc: "Site de converter qualquer moeda de vários países, com os dados atualizados em tempo real através de consumo de API"},
        {img: "./img/simulador-login.png", techs: "HTML, CSS, JavaScript", title: "Simulador de Login", github: "https://github.com/ArlleyL/Projetos-Pessoais/tree/main/Simulador-Login",
        desc: "O site simula um login e uma criação de um perfil em site"},
        {img: "./img/spotify-dashboard.png", techs: "HTML, CSS, JavaScript", title: "Replica da tela inicial do Spotify",
        desc: "Esse site imita aparência do app de música SPOTIFY com musicas, artístas e album populares no momento em que o projeto foi feito."},
        {img: "./img/sim-copa-26.png", techs: "REACT, CSS", title: "Simulador de Copa do Mundo FIFA 2026", github: "https://github.com/ArlleyL/Simulador-de-Copa-do-mundo-2026", url: "https://glistening-travesseiro-de820a.netlify.app/", 
        desc: "O usuário escolhe quais seleções que estão na Copa do Mundo passam em cada fase até ser campeão do torneio"}
    ]

    const projectsBox = document.querySelector('.projects-box');
    const quantityProjects = document.getElementById("quantity-projects");

    quantityProjects.textContent = projects.length;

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
                <div class="link-to-project">
                    <a class="see-project" style="display:${project.github ? "block" : "none"}" href="${project.github}">Ver no GitHub</a>
                    <a class="see-project" style="display:${project.url ? "block" : "none"}" href="${project.url}">Ver Projeto</a>
                </div>
            `
        projectCard.innerHTML = contentProject;
        projectsBox.appendChild(projectCard);
    })
})