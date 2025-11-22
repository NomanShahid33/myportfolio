import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-navy-900 border-t border-white/10 py-8 mt-20">
            <div className="container mx-auto px-4 text-center text-slate-400">
                <p>&copy; {new Date().getFullYear()} Noman Shahid. All rights reserved.</p>
                <p className="text-sm mt-2">Built with React, Tailwind CSS & Framer Motion</p>
            </div>
        </footer>
    );
};

export default Footer;
