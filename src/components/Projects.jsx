import React from 'react';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Folder } from 'lucide-react';

const Projects = () => {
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
    ];

    return (
        <section id="projects" className="py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="flex items-center text-2xl md:text-3xl font-bold text-slate-200 mb-12">
                    <span className="text-teal-400 mr-2">03.</span> Some Things I've Built
                    <span className="ml-4 h-px bg-navy-700 flex-grow max-w-xs"></span>
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            className="bg-navy-800 p-6 rounded-lg glass-card hover:bg-navy-700 transition-colors group"
                        >
                            <div className="flex justify-between items-center mb-6">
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

                            <h3 className="text-xl font-bold text-slate-200 mb-2 group-hover:text-teal-400 transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                                {project.description}
                            </p>

                            <ul className="flex flex-wrap gap-3 text-xs font-mono text-slate-500 mt-auto">
                                {project.tech.map((t) => (
                                    <li key={t}>{t}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
