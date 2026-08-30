

import React from 'react';
import { Link } from 'react-router-dom';
import { Swords, Github } from 'lucide-react';


const LandingFooter: React.FC = () => {
    const socialLinks = [
        { icon: <Github size={20} />, href: 'https://github.com/robotjaol/deepthink-gamma', label: 'DeepThink on GitHub' },
    ];

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="bg-light-secondary dark:bg-dark-secondary text-light-text dark:text-dark-text">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-12">
                    <div className="md:col-span-1">
                        <div className="flex items-center space-x-2 mb-4">
                            <Swords size={28} className="text-light-text dark:text-dark-gold"/>
                            <span className="text-2xl font-bold">DeepThink</span>
                        </div>
                        <p className="text-gray-500 dark:text-gray-400">Open-source Public Alpha for practicing professional judgment.</p>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Product</h4>
                        <ul className="space-y-2">
                            <li><button type="button" onClick={() => scrollToSection('features')} className="hover:underline">Features</button></li>
                            <li><button type="button" onClick={() => scrollToSection('how-it-works')} className="hover:underline">How It Works</button></li>
                            <li><button type="button" onClick={() => scrollToSection('faq')} className="hover:underline">FAQ</button></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Project</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:underline">About</Link></li>
                            <li><Link to="/community" className="hover:underline">Community & Contributors</Link></li>
                            <li><Link to="/contact" className="hover:underline">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li><Link to="/privacy" className="hover:underline">Alpha Privacy Notice</Link></li>
                            <li><Link to="/terms" className="hover:underline">Experimental Use Notice</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-300 dark:border-gray-700 py-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 dark:text-gray-400">&copy; {new Date().getFullYear()} robotjaol. Open source under the MIT License.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        {socialLinks.map((link, i) => (
                            <a key={i} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} className="text-gray-500 hover:text-light-accent dark:hover:text-dark-accent transition-colors">{link.icon}</a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default LandingFooter;
