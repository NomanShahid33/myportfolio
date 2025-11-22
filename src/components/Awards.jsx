import React from 'react';
import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const Awards = () => {
    const awards = [
        {
            title: 'Scholarship Certificate',
            issuer: 'C&T Department',
            date: 'May 2025',
            description: 'Associated with Iqra University (Official), FALL-2024 session (3.92 GPA)',
        },
        {
            title: 'Scholarship Certificate',
            issuer: 'C&T Department',
            date: 'Nov 2024',
            description: 'Associated with Iqra University (Official), Spring 2024 session (3.92 GPA)',
        },
        {
            title: 'Scholarship Certificate',
            issuer: 'C&T Department',
            date: 'May 2024',
            description: 'Associated with Iqra University (Official), FALL-2023 session (3.789 GPA)',
        },
        {
            title: 'Bano Qabil Volunteer Certificate',
            issuer: 'Alkhidmat Foundation Islamabad',
            date: 'Dec 2023',
            description: 'For Volunteering and Invigilation at BANO QABIL TALENT TEST 10k youth | F-9 Park Islamabad',
        },
        {
            title: 'Scholarship Certificate',
            issuer: 'C&T Department',
            date: 'Jan 2023',
            description: 'Associated with Iqra University (Official), SPRING-2023 session (3.6 GPA)',
        },
        {
            title: 'Boy Scouts Murree',
            issuer: 'Punjab Boy Scouts Association',
            date: 'Aug 2017',
            description: '7 Days camping training in Ghora Gali Murree. Associated with Govt High School Chak no 71 SB Sargodha',
        },
        {
            title: 'Quaid-e-Azam Boy Scouts',
            issuer: 'Punjab Boy Scouts Association',
            date: 'May 2017',
            description: 'Written and Oral competition. Associated with Govt High School Chak no 71 SB Sargodha',
        },
        {
            title: 'Iqbal Scouts',
            issuer: 'Punjab Scouts Association',
            date: 'Apr 2015',
            description: 'Written and oral competition. Associated with Govt High School Chak no 71 SB Sargodha',
        },
    ];

    return (
        <section id="awards" className="py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
            >
                <h2 className="flex items-center text-2xl md:text-3xl font-bold text-slate-200 mb-12">
                    <span className="text-teal-400 mr-2">05.</span> Honors & Awards
                    <span className="ml-4 h-px bg-navy-700 flex-grow max-w-xs"></span>
                </h2>

                <div className="relative border-l border-navy-700 ml-3 md:ml-6 space-y-8">
                    {awards.map((award, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative pl-8 md:pl-12"
                        >
                            {/* Timeline Dot */}
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-teal-400 ring-4 ring-navy-900"></div>

                            <div className="bg-navy-800 p-5 rounded-lg glass-card hover:bg-navy-700 transition-colors group">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                                    <h3 className="text-lg font-bold text-slate-200 group-hover:text-teal-400 transition-colors">
                                        {award.title}
                                    </h3>
                                    <span className="text-xs font-mono text-teal-400 bg-teal-400/10 px-2 py-1 rounded w-fit mt-2 md:mt-0">
                                        {award.date}
                                    </span>
                                </div>

                                <p className="text-slate-400 font-medium text-sm mb-2">{award.issuer}</p>
                                <p className="text-slate-500 text-sm leading-relaxed">
                                    {award.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Awards;
