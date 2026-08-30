import React from 'react';
import { motion, Variants } from 'framer-motion';

const sectionVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }
    }
};

const testimonialsData = [
    { name: "Fictional PR lead", quote: "A crisis-response scenario could help me compare several decisions before discussing the trade-offs with a mentor.", avatar: "https://picsum.photos/id/1025/100/100" },
    { name: "Fictional product lead", quote: "A practice loop like this could make a useful starting point for a team retrospective—not a replacement for expert review.", avatar: "https://picsum.photos/id/1027/100/100" },
    { name: "Fictional operations leader", quote: "Exploring an ambiguous scenario could help me identify assumptions and questions I might otherwise miss.", avatar: "https://picsum.photos/id/1011/100/100" },
];

const Testimonials: React.FC = () => (
    <motion.section
        id="testimonials"
        className="py-16 md:py-24"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={sectionVariants}
    >
        <div className="container mx-auto px-6 text-center">
            <p className="text-sm font-semibold text-light-accent dark:text-dark-accent uppercase tracking-widest mb-3">Demo content — not endorsements</p>
            <h2 className="text-4xl font-bold mb-4">Illustrative UI Testimonials</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto">
                Every name, role, quote, and avatar below is fictional placeholder content used only to demonstrate the interface. These are not real users, customers, reviews, or endorsements.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
                {testimonialsData.map((t, i) => (
                    <div key={i} className="p-8 bg-light-secondary dark:bg-dark-secondary rounded-xl text-left">
                        <p className="italic mb-6">"{t.quote}"</p>
                        <div className="flex items-center">
                            <img src={t.avatar} alt={`Fictional demo avatar for ${t.name}`} className="w-12 h-12 rounded-full mr-4" loading="lazy" />
                            <div>
                                <h4 className="font-bold">{t.name}</h4>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </motion.section>
);

export default Testimonials;
