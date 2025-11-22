import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-navy-900 text-slate-300 selection:bg-teal-400 selection:text-navy-900">
            <Navbar />
            <main className="container mx-auto px-4 pt-24 md:pt-32">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
