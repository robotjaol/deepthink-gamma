

import React from 'react';
import { motion } from 'framer-motion';

const TrustedBy: React.FC = () => (
    <motion.div
        className="py-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
    >
        <div className="container mx-auto px-6">
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-widest">Illustrative Professional Domains</p>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Example contexts for exploring the prototype—not customers, affiliations, or endorsements.</p>
            <div className="flex flex-wrap justify-center items-center gap-x-8 md:gap-x-12 gap-y-4 mt-4 text-gray-400 dark:text-gray-500">
                <span className="font-medium">Product & Strategy</span>
                <span className="font-medium">Design & Research</span>
                <span className="font-medium">Engineering & Operations</span>
                <span className="font-medium">Communication & Leadership</span>
            </div>
        </div>
    </motion.div>
);

export default TrustedBy;
