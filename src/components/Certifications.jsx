import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck } from 'lucide-react';

const Certifications = () => {
    const certifications = [
        {
            title: 'Certificate of completion - Intro to NLP',
            issuer: 'Learn365',
            date: 'Issued Nov 2025',
        },
        {
            title: 'Certificate of completion - Intro to AI',
            issuer: 'Learn365',
            date: 'Issued Nov 2025',
        },
        {
            title: 'Google Agentic AI',
            issuer: 'Kaggle',
            date: 'Issued Nov 2025',
        },
        {
            title: 'Microsoft Word (Office 2016)',
            issuer: 'Microsoft',
            date: 'Issued Dec 2020',
        },
    ];

    return (
        <section id="certifications" className="py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-3xl mx-auto"
            >
                <h2 className="flex items-center text-2xl md:text-3xl font-bold text-slate-200 mb-12">
                    <span className="text-teal-400 mr-2">04.</span> Certifications
                    <span className="ml-4 h-px bg-navy-700 flex-grow max-w-xs"></span>
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -5 }}
                            className="bg-navy-800 p-6 rounded-lg glass-card border-t-4 border-teal-400 flex flex-col items-center text-center"
                        >
                            <div className="bg-teal-400/10 p-3 rounded-full mb-4 text-teal-400">
                                <BadgeCheck size={32} />
                            </div>
                            <h3 className="text-lg font-bold text-slate-200 mb-2">{cert.title}</h3>
                            <p className="text-teal-400 font-mono text-sm mb-1">{cert.issuer}</p>
                            <p className="text-slate-500 text-xs">{cert.date}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Certifications;
