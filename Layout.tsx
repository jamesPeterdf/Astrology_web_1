import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Particles from '../common/Particles';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen relative text-white">
            <Particles />
            <Navbar />
            <main className="flex-grow pt-16 w-full z-10">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
