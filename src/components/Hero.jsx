import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { TypeAnimation } from 'react-type-animation';

const Hero = () => {
    return (
        <section id="about" className="min-h-[90vh] flex flex-col md:flex-row items-center justify-center gap-10 py-20">
            <div className="flex-1 space-y-6">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-teal-400 font-mono text-lg"
                >
                    Hi, my name is
                </motion.p>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold text-slate-200"
                >
                    Noman Shahid.
                </motion.h1>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-2xl md:text-4xl font-bold text-slate-400 h-20 md:h-auto"
                >
                    <TypeAnimation
                        sequence={[
                            'Bachelors in Artificial Intelligence.',
                            1000,
                            'Machine Learning Enthusiast.',
                            1000,
                            'Deep Learning Specialist.',
                            1000,
                            'Python Developer.',
                            1000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                    />
                </motion.div>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="max-w-xl text-slate-400 text-lg leading-relaxed"
                >
                    “Striving for progress, not perfection.” I am determined to delve deeper into AI complexities, unraveling the mysteries that drive technological innovation.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="flex flex-wrap gap-4 pt-4"
                >
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-teal-400 text-teal-400 rounded hover:bg-teal-400/10 transition-colors duration-300"
                    >
                        Check out my work <ArrowRight size={18} />
                    </a>
                    <a
                        href="#"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-slate-400 text-slate-300 rounded hover:bg-slate-800 transition-colors duration-300"
                    >
                        Download CV <Download size={18} />
                    </a>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex-1 flex justify-center md:justify-end"
            >
                <div className="relative w-64 h-64 md:w-80 md:h-80 group">
                    <div className="absolute inset-0 border-2 border-teal-400 rounded-lg translate-x-4 translate-y-4 transition-transform group-hover:translate-x-2 group-hover:translate-y-2"></div>
                    <div className="absolute inset-0 bg-navy-700 rounded-lg overflow-hidden glass-card">
                        <img
                            src="/new.png"
                            alt="Noman Shahid"
                            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
