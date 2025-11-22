import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
    const jobs = [
        {
            company: 'COMSATS Internet Services',
            role: 'SOC Management Trainee',
            range: 'Aug 2025 - Present',
            description: [
                'Working as a Security Operations Center (SOC) Management Trainee.',
                'Gaining hands-on experience in network security and monitoring.',
                'Collaborating with the security team to identify and mitigate threats.',
            ],
        },
        {
            company: 'Khastech Solutions',
            role: 'Cybersecurity AI Intern',
            range: 'Jul 2025 - Sep 2025',
            description: [
                'Interned as a Cybersecurity AI specialist.',
                'Applied Artificial Intelligence concepts to cybersecurity challenges.',
                'Worked on enhancing security protocols using machine learning techniques.',
            ],
        },
    ];

    return (
        <section id="experience" className="py-20 max-w-3xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <h2 className="flex items-center text-2xl md:text-3xl font-bold text-slate-200 mb-12">
                    <span className="text-teal-400 mr-2">02.</span> Where I've Worked
                    <span className="ml-4 h-px bg-navy-700 flex-grow max-w-xs"></span>
                </h2>

                <div className="space-y-12">
                    {jobs.map((job, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className="relative pl-8 border-l border-navy-700"
                        >
                            <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-teal-400"></span>
                            <h3 className="text-xl font-bold text-slate-200">
                                {job.role} <span className="text-teal-400">@ {job.company}</span>
                            </h3>
                            <p className="font-mono text-sm text-slate-400 mb-4">{job.range}</p>
                            <ul className="space-y-2">
                                {job.description.map((desc, i) => (
                                    <li key={i} className="flex items-start gap-2 text-slate-400">
                                        <span className="text-teal-400 mt-1.5 text-xs">▹</span>
                                        <span>{desc}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Experience;
