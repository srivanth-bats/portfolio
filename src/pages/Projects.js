import { useState } from "react";
import { motion } from "framer-motion";

function Projects() {
    const [filter, setFilter] = useState("All");

    const projects = [
        {
            title: "Subscription Manager App",
            description: "Manage and track subscriptions in one place.",
            status: "Completed",
            tag: "APK Available",
        },
        {
            title: "Employee Management Portal",
            description: "HR system with login, attendance, leave, and payroll.",
            status: "Completed",
            tag: "Java + MySQL",
        },
        {
            title: "E-Sports Tournament Tracker",
            description: "Real-time tournament tracking with notifications.",
            status: "In Progress",
            tag: "In Progress",
        },
    ];

    const filteredProjects =
        filter === "All"
            ? projects
            : projects.filter((p) => p.status === filter);

    return (
        <div className="container">
            <h1 className="main-title">Projects</h1>

            {/* FILTER BUTTONS */}
            <div style={{ marginBottom: "20px" }}>
                <button onClick={() => setFilter("All")}>All</button>
                <button onClick={() => setFilter("Completed")}>Completed</button>
                <button onClick={() => setFilter("In Progress")}>In Progress</button>
            </div>

            {/* ANIMATED LIST */}
            {filteredProjects.map((project, index) => (
                <motion.div
                    className="project"
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                    <h2>{project.title}</h2>
                    <p>{project.description}</p>
                    <span className="tag">{project.tag}</span>
                </motion.div>
            ))}
        </div>
    );
}

export default Projects;