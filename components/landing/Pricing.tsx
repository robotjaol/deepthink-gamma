

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Check } from 'lucide-react';

const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
    }
};

const Pricing: React.FC = () => {
    const plans = [
        { name: "Explorer Concept", price: "Illustrative", features: ["Limited practice scenarios", "Basic reflection summaries", "Community resources"] },
        { name: "Pro Concept", price: "Illustrative", featured: true, features: ["Expanded scenario access", "Deeper learning analytics", "Progress concepts"] },
        { name: "Organization Concept", price: "Illustrative", features: ["Shared learning contexts", "Team administration concepts", "Possible integration and API direction"] }
    ];

    return (
        <motion.section
            id="pricing"
            className="bg-light-secondary dark:bg-dark-secondary py-16 md:py-24"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
        >
            <div className="container mx-auto px-6 text-center">
                <p className="text-sm font-semibold text-light-accent dark:text-dark-accent uppercase tracking-widest mb-3">Product concept</p>
                <h2 className="text-4xl font-bold mb-4">Conceptual Editions</h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-6 max-w-3xl mx-auto">
                    These cards illustrate possible product direction only. Plans, pricing, paid tiers, enterprise support, account management, and API access are not currently commercial offerings.
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-16 max-w-3xl mx-auto">
                    There is nothing to purchase. Availability, scope, and pricing have not been decided; follow the public roadmap for future direction.
                </p>
                <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            className={`relative p-8 rounded-xl border flex flex-col ${plan.featured ? 'border-light-accent dark:border-dark-accent dark:shadow-glow' : 'border-gray-200 dark:border-gray-700'} bg-light-primary dark:bg-dark-primary`}
                            custom={i}
                            variants={{
                                hidden: { opacity: 0, y: 20 },
                                visible: (i: number) => ({
                                    opacity: 1, y: 0, transition: { delay: i * 0.1 }
                                })
                            }}
                        >
                            {plan.featured && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 px-4 py-1 bg-light-accent dark:bg-dark-accent text-light-text dark:text-dark-primary font-semibold rounded-full text-sm">Concept only</div>}
                            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                            <p className="text-2xl font-extrabold mb-6">{plan.price}</p>
                            <ul className="space-y-4 text-left mb-8 flex-grow">
                                {plan.features.map(feat => (
                                    <li key={feat} className="flex items-start space-x-3">
                                        <Check className="text-green-500 mt-1 flex-shrink-0" size={20} />
                                        <span>{feat}</span>
                                    </li>
                                ))}
                            </ul>
                            <span className="w-full rounded-lg bg-light-secondary dark:bg-dark-secondary px-4 py-2 font-semibold text-gray-600 dark:text-gray-300">Not available for purchase</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
};

export default Pricing;
