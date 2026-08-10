// This page contains project data for the MAIN home page only

const projects = [
    // {
    //     title: "Visual Novel Game Engine",
    //     description: "A personal project of a game engine for 2D visual novel games. WIP",
    //     diskImage: "Assets/disk.svg",
    //     caseImage: "Assets/DiskCase_DialogueEditor.svg",
    //     buttonImage: "Assets/DiskCase_Gallery_New.svg",
    //     buttons: [
    //         { text: "Read More", link: "#" },
    //         { text: "GitHub", link: "#" }
    //     ]        
    // },
    // {
    //     title: "Portfolio Website",
    //     role: "Developer",
    //     company: "Personal Project",
    //     description: "Designed and programmed this portfolio website using JavaScript, HTML, and CSS. This website uses reusable project data objects and a shared project page template.",
    //     skills: ["JavaScript", "HTML", "CSS", "Data-Driven UI"],
    //     diskImage: "Assets/Projects/RealTime/Disk_RealTime.svg",
    //     caseImage: "Assets/Projects/RealTime/DiskCase_RealTime.svg",
    //     buttonImage: "Assets/MainPage/DiskCase_Gallery_New.svg",
    //     buttons: [
    //         { text: "Read More", link: "project.html?id=website" }
    //     ]
    // },
    {
        title: "Render Automation",
        role: "Junior Software Developer",
        company: "RealTime UK (April 2025 - June 2026)",
        description: "Research and Development (R&D) projects. Developed cross-application tools and automation systems in Python, C++, and PowerShell to link Unreal Engine, Deadline, Nuke, and Photoshop, enabling a fully automated automotive rendering pipeline.",
        skills: ["Python", "C++", "Unreal Engine Blueprints", "TeamCity"],
        diskImage: "Assets/Projects/RealTime/Disk_RealTime.svg",
        caseImage: "Assets/Projects/RealTime/DiskCase_RealTime.svg",
        buttonImage: "Assets/MainPage/DiskCase_Gallery.svg",
        buttons: [
            { text: "Read More", link: "project.html?id=render-automation" },
            { text: "RealTime Website", link: "https://realtimeuk.com/"}
        ]
    },
    {
        title: "Dialogue Editor",
        role: "Research",
        company: "University Thesis (2024)",
        description: "A University research project focused on creating a node based dialogue editor plugin for Unity. This project explores various design theories to create a user-friendly dialogue creation interface.",
        skills: ["C#", "UI/UX"],
        diskImage: "Assets/Projects/DialogueEditor/Disk_DialogueEditor.svg",
        caseImage: "Assets/Projects/DialogueEditor/DiskCase_DialogueEditor.svg",
        buttonImage: "Assets/MainPage/DiskCase_Gallery.svg",
        buttons: [
            { text: "Read More", link: "project.html?id=dialogue-editor" },
            { text: "GitHub", link: "https://github.com/KainzerKrista/IndividualResearchProject" }
        ]
    },
    {
        title: "Fable",
        role: "Associate Technical Designer",
        company: "Playground Games (July 2022 - 2023)",
        description: "Prototyped gameplay (combat) and quest systems using C++ and visual scripting. Created IMGUI debug menus for quicker designer debugging.",
        skills: ["C++", "Visual Scripting", "IMGUI"],
        diskImage: "Assets/Projects/Fable/Disk_Fable.svg",
        caseImage: "Assets/Projects/Fable/DiskCase_Fable.svg",
        buttonImage: "Assets/MainPage/DiskCase_Gallery.svg",
        buttons: [
            { text: "Read More", link: "project.html?id=fable" },
            { text: "Trailer", link: "https://www.youtube.com/watch?v=x_03JQUc9Ao" }
        ]
    }
    // {
    //     title: "Fromage Fortress",
    //     role: "UI Designer/Programmer",
    //     company: "University Group Project  (2024)",
    //     description: "As showcased in Insomnia 2024! \n A tower defence game where you play as a cat contracted to defend people's home from pesky mice.",
    //     skills: ["C#"],
    //     diskImage: "Assets/Projects/FromageFortress/Disk_FromageFortress.svg",
    //     caseImage: "Assets/Projects/FromageFortress/DiskCase_FromageFortress.svg",
    //     buttonImage: "Assets/MainPage/DiskCase_Gallery.svg",
    //     buttons: [
    //         { text: "Read More", link: "Projects/fromage-fortress.html" },
    //         { text: "Itch.io", link: "https://coldsoupstudios.itch.io/fromage-fortress-v4-2" }
    //     ]
    // }
];

const galleryItems = [
    // {
    //     image: "Assets/Projects/Card_Website.svg",
    //     title: "Website Development",
    //     description: "Developer | Personal Project",
    //     link: "project.html?id=website"
    // },
    {
        image: "Assets/Projects/RealTime/Card_RealTime.svg",
        title: "Research and Development",
        description: "Junior Software Developer | RealTime",
        link: "project.html?id=render-automation"
    },
    {
        image: "Assets/Projects/DialogueEditor/Card_DialogueEditor.svg",
        title: "Dialogue Editor",
        description: "University Research Project",
        link: "project.html?id=dialogue-editor"
    },
    {
        image: "Assets/Projects/Fable/Card_Fable.svg",
        title: "Fable",
        description: "Associate Technical Designer | Playground Games",
        link: "project.html?id=fable"
    },
    {
        image: "Assets/Projects/FromageFortress/Card_FromageFortress.svg",
        title: "Fromage Fortress",
        description: "UI Designer/Programmer | University Group Project",
        link: "project.html?id=fromage-fortress"
    }
]

let currentProjectIndex = 0;
let isChangingProject = false;
let autoCycleTimer = null;

/* DISK ELEMENTS */
const projectSlide = document.getElementById("disk-slide");
const projectTitle = document.getElementById("projectTitle");
const projectRoleCompany = document.getElementById("projectRoleCompany");
const projectSkillRow = document.getElementById("projectSkillRow");
const projectDescription = document.getElementById("projectDescription");
const projectDisk = document.getElementById("disk");
const projectCase = document.getElementById("disk-case-img");
const projectButtonRow = document.getElementById("projectButtonRow");
const projectWheel = document.getElementById("projectWheel");
const projectGallery = document.getElementById("projectGallery");

/* BANNER ARROW ELEMENTS */
const prevProjectBtn = document.getElementById("previousProject");
const nextProjectBtn = document.getElementById("nextProject");

function updateProject(project) {
    projectTitle.textContent = project.title;
    projectRoleCompany.textContent = `${project.role} | ${project.company}`;
    projectDescription.textContent = project.description;

    projectDisk.src = project.diskImage;
    projectCase.src = project.caseImage;

    projectButtonRow.innerHTML = "";

    project.buttons.forEach(button => {
        const link = document.createElement("a");
        link.textContent = button.text;
        link.href = button.link;

        const isExternalLink = button.link.startsWith("http");

        if (isExternalLink) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }

        projectButtonRow.appendChild(link);
    });

    projectSkillRow.innerHTML = "";

    project.skills.forEach(skill => {
        const skillTag = document.createElement("span");
        skillTag.className = "project-skill-tag";
        skillTag.textContent = skill;
        projectSkillRow.appendChild(skillTag);
    });
}

function showProject(direction = 1) {
    const project = projects[currentProjectIndex];
    updateProject(project);
    updateProjectWheelActiveState();

    projectSlide.classList.remove(
        "active",
        "exit-left",
        "exit-right",
        "from-left",
        "from-right"
    );

    if (direction === 1) {
        projectSlide.classList.add("from-left");
    } else {
        projectSlide.classList.add("from-right");
    }

    setTimeout(() => {
        projectSlide.classList.remove("from-left", "from-right");
        projectSlide.classList.add("active");
    }, 50);
}

function changeProject(direction) {
    if (isChangingProject) {
        return;
    }

    isChangingProject = true;

    projectSlide.classList.remove("active", "from-left", "from-right");

    if (direction === 1) {
        projectSlide.classList.add("exit-right");
    } else {
        projectSlide.classList.add("exit-left");
    }

    setTimeout(() => {
        currentProjectIndex += direction;

        if (currentProjectIndex >= projects.length) {
            currentProjectIndex = 0;
        }

        if (currentProjectIndex < 0) {
            currentProjectIndex = projects.length - 1;
        }

        showProject(direction);
        isChangingProject = false;
    }, 1000);
}

function changeProjectToIndex(newIndex, direction) {
    if (isChangingProject) {
        return;
    }

    isChangingProject = true;

    projectSlide.classList.remove("active", "from-left", "from-right");

    if (direction === 1) {
        projectSlide.classList.add("exit-right");
    } else {
        projectSlide.classList.add("exit-left");
    }

    setTimeout(() => {
        currentProjectIndex = newIndex;

        showProject(direction);
        isChangingProject = false;
    }, 1000);
}

function stopAutoCycle() {
    clearInterval(autoCycleTimer);
    autoCycleTimer = null;
}

function restartAutoCycle() {
    clearInterval(autoCycleTimer);

    autoCycleTimer = setInterval(() => {
        changeProject(1);
    }, 7000);
}

nextProjectBtn.addEventListener("click", () => {
    changeProject(1);
    restartAutoCycle();
});

prevProjectBtn.addEventListener("click", () => {
    changeProject(-1);
    restartAutoCycle();
});

function createProjectWheel() {
    projectWheel.innerHTML = "";

    projects.forEach((project, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "project-tab";
        button.setAttribute("aria-label", project.title);

        const image = document.createElement("img");
        image.src = project.buttonImage;
        image.alt = project.title;

        const label = document.createElement("span");
        label.textContent = project.title;

        button.appendChild(image);
        button.appendChild(label);

        button.addEventListener("click", () => {
            if (index === currentProjectIndex || isChangingProject) {
                stopAutoCycle();
                return;
            }

            const direction = index > currentProjectIndex ? 1 : -1;

            changeProjectToIndex(index, direction);
            stopAutoCycle();
        });

        projectWheel.appendChild(button);
    });
}

function updateProjectWheelActiveState() {
    const projectTabs = projectWheel.querySelectorAll(".project-tab");

    projectTabs.forEach((tab, index) => {
        const isActive = index === currentProjectIndex;

        tab.classList.toggle("active", isActive);

        if (isActive) {
            tab.setAttribute("aria-current", "true");
        } else {
            tab.removeAttribute("aria-current");
        }
    });
}

function createPortfolioGallery() {
    projectGallery.innerHTML = "";

    galleryItems.forEach(item => {
        const card = document.createElement("a");
        card.className = "gallery-card";
        card.href = item.link;

        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.title;

        const title = document.createElement("h3");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        card.appendChild(image);
        card.appendChild(title);
        card.appendChild(description);

        projectGallery.appendChild(card);
    });
}

createProjectWheel();
createPortfolioGallery();
showProject(1);
restartAutoCycle();
