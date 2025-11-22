import React from 'react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile.jpg';

const About = () => {
    const skills = [
        'Artificial Intelligence (AI)',
        'Machine Learning',
        'Deep Learning',
        'Python',
        'C++',
        'Java',
        'Data Structures',
        'Linux / Ubuntu',
    ];

    return (
        <section id="about" className="py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl mx-auto"
            >
                <h2 className="flex items-center text-2xl md:text-3xl font-bold text-slate-200 mb-8">
                    <span className="text-teal-400 mr-2">01.</span> About Me
                    <span className="ml-4 h-px bg-navy-700 flex-grow max-w-xs"></span>
                </h2>

                <div className="grid md:grid-cols-3 gap-10 text-slate-400">
                    <div className="md:col-span-2 space-y-4">
                        <p>
                            Embarking on a Bachelor's in Artificial Intelligence is an exciting step towards a promising future in this cutting-edge field. With an insatiable passion for AI, I am determined to delve deeper into its complexities, unraveling the mysteries that drive technological innovation.
                        </p>
                        <p>
                            I envision my journey as a relentless pursuit of knowledge, aiming not just to grasp theoretical concepts but also to acquire hands-on experience through internships and practical projects. My goal is to not only become proficient in the latest AI algorithms and technologies but also to cultivate a deep understanding of their ethical implications.
                        </p>
                        <p>
                            Here are a few technologies I've been working with recently:
                        </p>
                        <ul className="grid grid-cols-2 gap-2 mt-4 font-mono text-sm">
                            {skills.map((skill) => (
                                <li key={skill} className="flex items-center gap-2">
                                    <span className="text-teal-400">▹</span> {skill}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="relative group">
                        <div className="absolute inset-0 border-2 border-teal-400 rounded-lg translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                        <div className="relative bg-navy-700 rounded-lg overflow-hidden aspect-square glass-card">
                            <img
                                src={profileImg}
                                alt="Noman Shahid"
                                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                            />
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
