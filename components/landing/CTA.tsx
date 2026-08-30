

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import { Button } from '../ui/Button';

const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
    }
};

const CTA: React.FC = () => {
    const navigate = useNavigate();
    return (
        <section className="py-16 md:py-24">
            <div className="container mx-auto px-6">
                <motion.div
                    className="bg-light-secondary dark:bg-dark-secondary rounded-2xl p-8 md:p-12 text-center"
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Main CTA part */}
                    <p className="text-sm font-semibold uppercase tracking-widest text-light-accent dark:text-dark-accent mb-3">Open-source Public Alpha</p>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">Explore the Prototype Carefully</h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">Try the demo with fictional or sanitized data. AI output is experimental and should not guide high-stakes decisions.</p>
                    <Button size="lg" onClick={() => navigate('/login')} variant="primary">Open Demo Login</Button>
                    
                    {/* Divider */}
                    <div className="my-12 flex items-center justify-center">
                        <hr className="w-24 border-t-2 border-gray-300 dark:border-gray-700" />
                    </div>

                    {/* Newsletter part */}
                    <div>
                        <h3 className="text-2xl font-bold">Follow Development</h3>
                        <p className="text-gray-600 dark:text-gray-400 mt-2 mb-6 max-w-lg mx-auto">
                            Review the public roadmap, open issues, or contribute on GitHub. No email newsletter is currently operated.
                        </p>
                        <Button onClick={() => navigate('/community')} variant="secondary">Community & Contributors</Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default CTA;
