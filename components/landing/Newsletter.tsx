
import React from 'react';
import { motion } from 'framer-motion';

const Newsletter = () => (
    <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
            <motion.div
                className="bg-light-secondary dark:bg-dark-secondary rounded-2xl p-8 md:p-12"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6 }}
            >
                <div className="flex flex-col lg:flex-row justify-between items-center text-center lg:text-left gap-8">
                    <div>
                        <h2 className="text-3xl font-bold">Follow Development on GitHub</h2>
                        <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-lg">
                            DeepThink does not currently operate an email newsletter. Use the public repository for releases, issues, and roadmap updates.
                        </p>
                    </div>
                    <a href="https://github.com/robotjaol/deepthink-gamma" target="_blank" rel="noreferrer" className="font-semibold rounded-lg bg-light-accent dark:bg-dark-accent text-light-text dark:text-dark-primary px-6 py-3">View Repository</a>
                </div>
            </motion.div>
        </div>
    </section>
);

export default Newsletter;
