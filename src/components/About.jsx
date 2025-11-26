import React from 'react';
import { motion } from 'framer-motion';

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
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="max-w-3xl"
            >
                <div>
                    <h2 className="flex items-center text-2xl md:text-3xl font-bold text-slate-200 mb-8">
                        <span className="text-teal-400 mr-2">01.</span> About Me
                        <span className="ml-4 h-px bg-navy-700 flex-grow max-w-xs"></span>
                    </h2>

                    <div className="space-y-4 text-slate-400">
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
                </div>
            </motion.div>
        </section>
    );
};

export default About;
