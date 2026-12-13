import { useState } from "react";
import "./Architecture.css";

const components = [
    {
        name: "React Admin",
        description: "Browser-based management interface for administrators.",
        category: "Frontend"
    },
    {
        name: "Ghost Core",
        description: "Main Node.js application handling requests and server logic.",
        category: "Backend"
    },
    {
        name: "Content API",
        description: "Provides published content to websites and other clients.",
        category: "API"
    },
    {
        name: "Admin API",
        description: "Supports administration, content management, and settings.",
        category: "API"
    },
    {
        name: "MySQL",
        description: "Supported production database for Ghost application data.",
        category: "Database"
    },
    {
        name: "Redis",
        description: "Supporting service used in development and some integrations.",
        category: "Supporting Service"
    },
    {
        name: "Public Website",
        description: "Uses themes and server-side rendering to display publication content.",
        category: "Frontend"
    }
];

const tests = [
    "Functional testing",
    "Desktop and mobile testing",
    "Chrome and Firefox testing",
    "Accessibility testing",
    "Browser console testing"
];

function Architecture() {
    const [completed, setCompleted] = useState([]);
    const [search, setSearch] = useState("");

    const filteredComponents = components.filter((component) => {
        const text =
            `${component.name} ${component.description} ${component.category}`;

        return text.toLowerCase().includes(search.toLowerCase().trim());
    });

    function handleCheck(test) {
        setCompleted((previous) =>
            previous.includes(test)
                ? previous.filter((item) => item !== test)
                : [...previous, test]
        );
    }

    return (
        <div className="architecture">

            <nav className="navbar">
                <h2>Architecture Lab</h2>
                <div>
                    <a href="#overview">Overview</a>
                    <a href="#components">Components</a>
                    <a href="#diagram">Architecture</a>
                    <a href="#sources">Sources</a>
                    <a href="#qa">QA Testing</a>
                </div>
            </nav>

            <header className="hero">
                <p className="subtitle">SOFTWARE ENGINEERING PROJECT</p>
                <h1>Ghost Architecture Dashboard Application</h1>
                <p>
                    Exploring the architecture of an open-source
                    publishing platform.
                </p>
            </header>

            <section id="overview">
                <h2>Project Overview</h2>
                <p>
                    Ghost is an open-source publishing platform used
                    to create blogs, websites, and online publications.
                </p>
                <p>
                    Its server is built with Node.js and organized
                    into different application boundaries.
                </p>

                <div className="info-card">
                    <strong>Architecture Classification</strong>
                    <h3>Modular Monolith</h3>
                    <p>
                        This is my classification based on Ghost's
                        documented runtime structure. Ghost Core is
                        one main application with internal boundaries
                        and shared services.
                    </p>
                </div>
            </section>

            <section id="components">
                <h2>Main Components</h2>
                <p>
                    Search below to explore the responsibilities
                    of different Ghost components.
                </p>

                <label className="search-label" htmlFor="component-search">
                    Search components
                </label>

                <input
                    id="component-search"
                    className="component-search"
                    type="search"
                    placeholder="Try API, database, frontend..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />

                <p className="search-count" aria-live="polite">
                    Showing {filteredComponents.length} of {components.length} components
                </p>

                {filteredComponents.length > 0 ? (
                    <div className="components">
                        {filteredComponents.map((component) => (
                            <article className="component-card" key={component.name}>
                                <span className="component-category">
                                    {component.category}
                                </span>
                                <h3>{component.name}</h3>
                                <p>{component.description}</p>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state" role="status">
                        <h3>No components found</h3>
                        <p>
                            Try another search term or clear your search.
                        </p>
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                        >
                            Clear Search
                        </button>
                    </div>
                )}
            </section>

            <section id="diagram">
                <h2>Architecture Flow</h2>
                <p>
                    Simplified conceptual view. The APIs are routes
                    inside Ghost Core, not separate microservices.
                </p>

                <div className="flow">
                    <div>Users</div>
                    <span>↓</span>
                    <div>Browser Applications</div>
                    <span>↓ HTTP Requests</span>
                    <div>
                        Ghost Core
                        <small>Node.js / Express</small>
                        <small>Content API and Admin API</small>
                        <small>Services and data access</small>
                    </div>
                    <span>↓</span>
                    <div>MySQL Database</div>
                </div>

                <p>
                    Redis may support development and selected
                    integrations. It is not represented as a
                    required component of every Ghost installation.
                </p>
            </section>

            <section id="sources">
                <h2>Official Documentation</h2>
                <p>
                    These references were used to review and
                    fact-check the architecture description.
                </p>

                <ul className="source-list">
                    <li>
                        <a
                            href="https://github.com/TryGhost/Ghost/blob/main/docs/codebase/runtime-architecture.md"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Ghost Runtime Architecture
                        </a>
                    </li>
                    <li>
                        <a
                            href="https://github.com/TryGhost/Ghost/blob/main/docs/codebase/monorepo-structure.md"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Ghost Codebase Structure
                        </a>
                    </li>
                    <li>
                        <a
                            href="https://docs.ghost.org/content-api/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Ghost Content API Documentation
                        </a>
                    </li>
                </ul>
            </section>

            <section id="qa">
                <h2>Quality Assurance</h2>
                <p>
                    Use this checklist to track the test categories
                    you have actually verified.
                </p>

                <div className="qa-progress">
                    <h3>
                        Completed: {completed.length} / {tests.length}
                    </h3>

                    <div
                        className="progress-bar"
                        role="progressbar"
                        aria-label="QA checklist completion"
                        aria-valuemin="0"
                        aria-valuemax={tests.length}
                        aria-valuenow={completed.length}
                    >
                        <div
                            className="progress-fill"
                            style={{
                                width: `${(completed.length / tests.length) * 100}%`
                            }}
                        />
                    </div>
                </div>

                {tests.map((test) => (
                    <label className="qa-item" key={test}>
                        <input
                            type="checkbox"
                            checked={completed.includes(test)}
                            onChange={() => handleCheck(test)}
                        />
                        {test}
                    </label>
                ))}
            </section>

            <footer>
                <p>Ghost Architecture Dashboard Application</p>
                <p>Built with React and CSS | Software Architecture Project</p>
            </footer>

        </div>
    );
}

export default Architecture;