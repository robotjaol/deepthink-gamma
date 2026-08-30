import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FlaskConical } from 'lucide-react';
import { Button } from '../components/ui/Button';
import LandingHeader from '../components/layout/LandingHeader';
import LandingFooter from '../components/layout/LandingFooter';

const SubscribePage: React.FC = () => {
  const { planName } = useParams<{ planName: string }>();
  const navigate = useNavigate();

  return (
    <div className="bg-light-primary dark:bg-dark-primary text-light-text dark:text-dark-text min-h-screen flex flex-col">
      <LandingHeader />
      <main className="flex-grow flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl"
        >
          <FlaskConical size={72} className="mx-auto text-light-accent dark:text-dark-accent mb-6" />
          <p className="text-sm font-semibold uppercase tracking-widest text-light-accent dark:text-dark-accent mb-3">Product concept</p>
          <h1 className="text-4xl font-bold mb-4">Subscriptions are not available</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            {planName ? `The “${planName}” edition` : 'This edition'} is an illustrative product-direction concept. DeepThink does not currently sell plans, accept payments, or provide paid, enterprise, API, or support tiers.
          </p>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            The repository remains an open-source Public Alpha. Follow the roadmap for future direction; conceptual features and pricing may change or never ship.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" onClick={() => navigate('/')}>Return to the alpha</Button>
            <Button size="lg" variant="secondary" onClick={() => navigate('/community')}>Contribute</Button>
          </div>
        </motion.div>
      </main>
      <LandingFooter />
    </div>
  );
};

export default SubscribePage;
