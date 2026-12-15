document.addEventListener('DOMContentLoaded', () => {

    const stack = ['FRONTEND', 'BACKEND', 'FULLSTACK'];
    const techs = ['HTML', 'CSS', 'JS', 'REACT', 'MYSQL', 'JAVA', 'SPRING BOOT', 'NODE'];

    //{title: "", desc: ""},/
    const hardSkills = [
        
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

    //{title: "", desc: ""},/
    const softSkills = [
        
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

    /*{img: "./img/", techs: ``, title: "", github: "", url: "", 
        desc: "", stack: `${stack[]}`},*/

    const projects = [
        {img: "./img/img-em-branco.png", techs: `HTML, CSS, JavaScript`, title: "Projeto 1", github: "sim", url: "sim", 
        desc: "esse é o primeiro projeto para exemplo de visualização", stack: `${stack[0]}`},
        {img: "./img/img-em-branco.png", techs: `Java, MySQL, Spring Boot`, title: "Projeto 2", github: "sim", url: "", 
        desc: "esse é o segundo projeto para exemplo de visualização", stack: `${stack[1]}`},
        {img: "./img/img-em-branco.png", techs: `React, Java, Spring Boot, MySQL`, title: "Projeto 3", github: "", url: "sim", 
        desc: "esse é o terceiro projeto para exemplo de visualização", stack: `${stack[2]}`},
        {img: "./img/img-em-branco.png", techs: `HTML, CSS, JavaScript`, title: "Projeto 4", github: "", url: "", 
        desc: "esse é o primeiro projeto para exemplo de visualização", stack: `${stack[0]}`},

    ]

    const projectsBox = document.querySelector('.projects-box');
    const quantityProjects = document.getElementById("quantity-projects");

    quantityProjects.textContent = projects.length;

    const stackSelected = document.getElementById("stack");
    const tecnologySelected = document.getElementById("tecnology");
    const viewProjectSelected = document.getElementById("view-project");
    const filterBtn = document.getElementById("filter-btn");

    projects.forEach(project =>{
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        const contentProject = `
                <img src="${project.img}" alt="${project.title}" class="image-project">
                <p style="font-size: small;">${project.techs}</p>
                <p style="font-size:small; padding:10px;">Stack: ${project.stack.toUpperCase() || "não informado"}</p>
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
    

        filterBtn.addEventListener('click', ()=>{
            let visibleByStack = stackSelected.value === "ALL" || project.stack.toUpperCase().includes(stackSelected.value);
            let visibleByTechs = tecnologySelected.value === "ALL" || project.techs.toUpperCase().includes(tecnologySelected.value);

            let visibityByView;
            switch(viewProjectSelected.value){
                case "ALL": visibityByView = true; break;
                case "DEPLOY+GITHUB": visibityByView = project.url && project.github ? true : false; break;
                case "DEPLOY": visibityByView = project.url && !project.github ? true : false; break;
                case "GITHUB": visibityByView = project.github && !project.url ? true : false; break;
            }
            let visibity = visibleByStack && visibleByTechs && visibityByView;

            return projectCard.style.display = visibity ? "block" : "none";
        });

        projectsBox.appendChild(projectCard);

    });


    
})