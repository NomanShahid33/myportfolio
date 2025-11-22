import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';

const Projects = () => {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["1%", "-75%"]);

    const projects = [
        {
            title: 'Connect Swap',
            description: 'A C++ project demonstrating proficiency in algorithms and data structures. Involves complex logic for connecting and swapping elements efficiently.',
            tech: ['C++', 'Algorithms', 'Data Structures'],
            github: '#',
            external: '#',
        },
        {
            title: 'AI Research Project',
            description: 'Exploring the ethical implications of Artificial Intelligence in modern society. A research-based initiative to understand the societal impact of AI.',
            tech: ['Artificial Intelligence', 'Research', 'Ethics'],
            github: '#',
            external: '#',
        },
        {
            title: 'Data Analysis Portfolio',
            description: 'A collection of data analysis and visualization projects using Python and R. Showcasing ability to derive insights from complex datasets.',
            tech: ['Python', 'R', 'Data Visualization'],
            github: '#',
            external: '#',
        },
        {
            title: 'Car Detection and Counter',
            description: 'Computer Vision based car detection and counter using OpenCV and Python.',
            tech: ['Python', 'OpenCV', 'Computer Vision'],
            github: '#',
            external: '#',
        },
        {
            title: 'Agentic Automation',
            description: 'AI based automation using Python, Ollama and CrewAI.',
            tech: ['Python', 'Ollama', 'CrewAI'],
            github: '#',
            external: '#',
        }
    ];

    return (
        <section ref={targetRef} id="projects" className="relative h-[300vh] bg-navy-900">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-8 px-20">
                    <div className="min-w-[300px] flex flex-col justify-center">
                        <h2 className="flex items-center text-4xl md:text-6xl font-bold text-slate-200 mb-8">
                            <span className="text-teal-400 mr-4">03.</span>
                            Some Things <br /> I've Built
                        </h2>
                        <p className="text-slate-400 text-lg max-w-md">
                            A selection of projects that showcase my passion for AI, development, and problem solving. Scroll to explore.
                        </p>
                    </div>

                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative h-[450px] w-[350px] flex-shrink-0 overflow-hidden rounded-xl bg-navy-800 p-8 glass-card hover:bg-navy-700 transition-colors border border-white/10"
                        >
                            <div className="flex justify-between items-center mb-8">
                                <Folder size={40} className="text-teal-400" />
                                <div className="flex gap-4 text-slate-400">
                                    <a href={project.github} className="hover:text-teal-400 transition-colors">
                                        <Github size={20} />
                                    </a>
                                    <a href={project.external} className="hover:text-teal-400 transition-colors">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold text-slate-200 mb-4 group-hover:text-teal-400 transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-slate-400 mb-8 text-sm leading-relaxed">
                                {project.description}
                            </p>

                            <ul className="absolute bottom-8 left-8 flex flex-wrap gap-3 text-xs font-mono text-slate-500">
                                {project.tech.map((t) => (
                                    <li key={t}>{t}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
