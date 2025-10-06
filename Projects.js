import React from "react";

function Projects() {
    const projectList = [
        { title: "HTML", desc: "A simple task using HTML." },
        { title: "LOGIN FORM", desc: "A simple task using HTML." },
        { title: "SNAKE", desc: "A task by using React JS." }
    ];

    return (
        <section id="projects" className="projects">
            <h2>Projects</h2>
            <div className="project-list">
                {projectList.map((project, index) => (
                    <div key={index} className="project-card">
                        <h3>{project.title}</h3>
                        <p>{project.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;