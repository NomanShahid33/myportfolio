import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Copy, ExternalLink } from 'lucide-react';

const Contact = () => {
    const [showModal, setShowModal] = useState(false);
    const email = "nomiarain222@gmail.com";

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        alert('Email copied to clipboard!');
    };

    return (
        <section id="contact" className="py-20 text-center max-w-2xl mx-auto px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                <p className="text-teal-400 font-mono mb-4">04. What's Next?</p>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-200 mb-6">Get In Touch</h2>
                <p className="text-slate-400 text-lg mb-12">
                    I'm currently looking for new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <button
                    onClick={() => setShowModal(true)}
                    className="inline-block px-8 py-4 border border-teal-400 text-teal-400 rounded hover:bg-teal-400/10 transition-colors duration-300 font-mono"
                >
                    Say Hello
                </button>
            </motion.div>

            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-900/80 backdrop-blur-sm"
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-navy-800 border border-teal-400/30 rounded-lg p-8 max-w-md w-full shadow-2xl relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setShowModal(false)}
                                className="absolute top-4 right-4 text-slate-400 hover:text-teal-400 transition-colors"
                            >
                                <X size={24} />
                            </button>

                            <h3 className="text-2xl font-bold text-slate-200 mb-4">Contact Me</h3>

                            <p className="text-slate-400 mb-6 text-sm">
                                If your email client isn't set up, you can copy my email address or use the direct Gmail link below.
                            </p>

                            <div className="space-y-4">
                                <a
                                    href={`mailto:${email}`}
                                    className="flex items-center justify-center gap-3 w-full p-4 bg-navy-700 hover:bg-navy-600 text-slate-200 rounded-lg transition-colors group"
                                >
                                    <Mail className="text-teal-400 group-hover:scale-110 transition-transform" size={20} />
                                    Open Default Email App
                                </a>

                                <a
                                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-3 w-full p-4 bg-navy-700 hover:bg-navy-600 text-slate-200 rounded-lg transition-colors group"
                                >
                                    <ExternalLink className="text-teal-400 group-hover:scale-110 transition-transform" size={20} />
                                    Open in Gmail
                                </a>

                                <button
                                    onClick={handleCopy}
                                    className="flex items-center justify-center gap-3 w-full p-4 border border-teal-400/50 hover:bg-teal-400/10 text-teal-400 rounded-lg transition-colors"
                                >
                                    <Copy size={20} />
                                    Copy Email Address
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Contact;
