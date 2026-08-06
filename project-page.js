// This script creates a project page template with data set in project-data.js

const params = new URLSearchParams(window.location.search);
const projectId = params.get("id");

const project = projectPages[projectId];

if (!project) {
    document.body.innerHTML = `
        <main class="project-page">
            <section class="project-page-paper">
                <h1>ERROR: Project Not Found!</h1>
                <p>The project page you are looking for does not exist.</p>
                <a href="index.html">Back to homepage</a>
            </section>
        </main>
    `;
} else {
    //Setting the project page content
    document.title = `${project.title} | Krista Kainzer`;

    setText("projectPageTitle", project.title);
    setText("projectCompany", project.company);    
    setText("projectRole", project.role);
    setText("projectTimeSpent", project.timeSpent);

    showOptionalTextLine("releaseDateLine", "projectReleaseDate", project.releaseDate);
    showOptionalTextLine("timeSpentLine", "projectTimeSpent", project.timeSpent);

    setBannerBackground("projectTitleSection", project.bannerImage);

    createTagList("projectSkillToolTags", project.skillsAndTools);
    createLinks("projectTopLinks", project.topLinks);
    createLinks("projectBottomLinks", project.bottomLinks);

    createTextImageSection(
        "summarySection",
        "projectSummary",
        "summaryImages",
        project.summary
    );

    createKeyFeatures(project.keyFeatures);
    createResultSection(project.result);

    createOtherProjects();
}

// Matches the element ID to the data sheet to show the correct text
function setText(elementId, value) {
    const element = document.getElementById(elementId);

    if (!element) {
        return;
    }

    element.textContent = value || "";
}

function showOptionalTextLine(lineId, textId, value) {
    const line = document.getElementById(lineId);
    const textElement = document.getElementById(textId);

    if (!line || !textElement) {
        return;
    }

    if (!value || value.trim() === "") {
        line.classList.add("is-hidden");
        return;
    }

    line.classList.remove("is-hidden");
    textElement.textContent = value;
}

function createTagList(containerId, tags) {
    const container = document.getElementById(containerId);

    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (!tags || tags.length === 0) {
        container.classList.add("is-hidden");
        return;
    }

    container.classList.remove("is-hidden");

    tags.forEach(tagText => {
        const tag = document.createElement("span");
        tag.className = "project-title-tag";
        tag.textContent = tagText;
        container.appendChild(tag);
    });
}

function setBannerBackground(sectionId, imageSrc) {
    const section = document.getElementById(sectionId);

    if (!section || !imageSrc) {
        return;
    }

    section.style.backgroundImage = `
        linear-gradient(rgba(47, 53, 89, 0.75), rgba(47, 53, 89, 0.75)),
        url("${imageSrc}")
    `;
}

function createTextImageSection(sectionId, textId, imageContainerId, sectionData) {
    const section = document.getElementById(sectionId);
    const textElement = document.getElementById(textId);
    const imageContainer = document.getElementById(imageContainerId);

    if (!section || !textElement || !imageContainer) {
        return;
    }

    const contentGrid = section.querySelector(".section-content-grid");

    if (!sectionData || (!sectionData.text && (!sectionData.images || sectionData.images.length === 0))) {
        section.classList.add("is-hidden");
        return;
    }

    section.classList.remove("is-hidden");

    textElement.textContent = sectionData.text || "";

    const hasImages = sectionData.images && sectionData.images.length > 0;

    if (contentGrid) {
        contentGrid.classList.toggle("has-images", hasImages);
    }

    createImageGrid(imageContainer, sectionData.images);
}

function createImageGrid(container, images) {
    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (!images || images.length === 0) {
        container.classList.add("is-hidden");
        delete container.dataset.count;
        return;
    }

    container.classList.remove("is-hidden");

    const limitedImages = images.slice(0, 4);
    container.dataset.count = limitedImages.length;

    limitedImages.forEach(item => {
        const image = document.createElement("img");
        image.src = item.src;
        image.alt = item.alt || "";
        container.appendChild(image);
    });
}

function createKeyFeatures(features) {
    const section = document.getElementById("keyFeaturesSection");
    const container = document.getElementById("projectKeyFeatures");

    if (!section || !container) {
        return;
    }
    container.innerHTML = "";

    if (!features || features.length === 0) {
        section.classList.add("is-hidden");
        return;
    }

    section.classList.remove("is-hidden");

    features.forEach(feature => {
        const featureBlock = document.createElement("article");
        featureBlock.className = "key-feature-block";

        const title = document.createElement("h3");
        title.textContent = feature.title;

        const text = document.createElement("p");
        text.textContent = feature.text;

        featureBlock.appendChild(title);
        featureBlock.appendChild(text);

        if (feature.problem) {
            const problemBlock = document.createElement("div");
            problemBlock.className = "feature-subsection";

            const problemTitle = document.createElement("h4");
            problemTitle.textContent = "Problem";

            const problemText = document.createElement("p");
            problemText.textContent = feature.problem;

            problemBlock.appendChild(problemTitle);
            problemBlock.appendChild(problemText);

            featureBlock.appendChild(problemBlock);
        }

        if (feature.technicalBreakdown) {
            const breakdownBlock = document.createElement("div");
            breakdownBlock.className = "feature-subsection";

            const breakdownTitle = document.createElement("h4");
            breakdownTitle.textContent = "Technical Breakdown";

            breakdownBlock.appendChild(breakdownTitle);

            if (Array.isArray(feature.technicalBreakdown)) {
                feature.technicalBreakdown.forEach(section => {
                    const sectionBlock = document.createElement("div");
                    sectionBlock.className = "technical-breakdown-section";

                    const sectionHeading = document.createElement("h5");
                    sectionHeading.textContent = section.heading;

                    const sectionText = document.createElement("p");
                    sectionText.textContent = section.text;

                    sectionBlock.appendChild(sectionHeading);
                    sectionBlock.appendChild(sectionText);
                    if (section.images && section.images.length > 0) {
                        const imageGrid = document.createElement("div");
                        imageGrid.className = "section-image-grid technical-breakdown-image-grid";

                        createImageGrid(imageGrid, section.images);

                        sectionBlock.appendChild(imageGrid);
                    }

                    breakdownBlock.appendChild(sectionBlock);
                });
            } else {
                const breakdownText = document.createElement("p");
                breakdownText.textContent = feature.technicalBreakdown;
                breakdownBlock.appendChild(breakdownText);
            }

            featureBlock.appendChild(breakdownBlock);
        }

        const featureImages = feature.images || [];

        if (feature.image) {
            featureImages.push({
                src: feature.image,
                alt: feature.title
            });
        }

        if (featureImages.length > 0) {
            const imageGrid = document.createElement("div");
            imageGrid.className = "section-image-grid";

            createImageGrid(imageGrid, featureImages);

            featureBlock.appendChild(imageGrid);
        }

        container.appendChild(featureBlock);
    });
}

function createResultSection(result) {
    createTextImageSection(
        "resultSection",
        "projectResult",
        "resultImages",
        result
    );
}

function createLinks(containerId, links) {
    const container = document.getElementById(containerId);

    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (!links || links.length === 0) {
        container.classList.add("is-hidden");
        return;
    }

    container.classList.remove("is-hidden");

    links.forEach(item => {
        const link = document.createElement("a");
        link.href = item.href;
        link.textContent = item.text;

        if (item.href.startsWith("http")) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }

        container.appendChild(link);
    });
}

function createOtherProjects() {
    const container = document.getElementById("otherProjects");
    container.innerHTML = "";

    Object.keys(projectPages).forEach(id => {
        if (id === projectId) {
            return;
        }

        const otherProject = projectPages[id];

        const link = document.createElement("a");
        link.href = `project.html?id=${id}`;
        link.textContent = otherProject.title;

        container.appendChild(link);
    });
}