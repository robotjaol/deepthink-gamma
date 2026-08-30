import React from 'react';
import StaticPageLayout from '../components/layout/StaticPageLayout';

const ContactPage: React.FC = () => (
  <StaticPageLayout title="Contact the Project">
    <p>
      DeepThink is an open-source Public Alpha. There are no separate sales, support, or press departments and no commercial plans are currently offered.
    </p>

    <div className="grid md:grid-cols-2 gap-8 mt-8">
      <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
        <h2 className="text-2xl font-bold mb-2">Project questions</h2>
        <p className="mb-4">For non-sensitive questions that do not belong in a GitHub issue:</p>
        <a href="mailto:robotjaol@gmail.com" className="text-light-accent dark:text-dark-accent font-semibold">robotjaol@gmail.com</a>
      </div>
      <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg">
        <h2 className="text-2xl font-bold mb-2">Issues and contributions</h2>
        <p className="mb-4">Use GitHub for reproducible bugs, feature proposals, and contribution discussions.</p>
        <a href="https://github.com/robotjaol/deepthink-gamma/issues" target="_blank" rel="noreferrer" className="text-light-accent dark:text-dark-accent font-semibold">Open GitHub Issues</a>
      </div>
    </div>

    <p className="pt-8">
      Do not email or publicly post credentials or exploitable vulnerability details. Follow the repository Security Policy for private reporting.
    </p>
  </StaticPageLayout>
);

export default ContactPage;
