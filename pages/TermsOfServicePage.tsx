import React from 'react';
import StaticPageLayout from '../components/layout/StaticPageLayout';

const TermsOfServicePage: React.FC = () => (
  <StaticPageLayout title="Experimental Use Notice">
    <p className="text-sm text-gray-500 dark:text-gray-400">Last reviewed: August 30, 2026</p>
    <p>
      DeepThink is experimental open-source alpha software. It is provided for exploration, learning, testing, and contribution—not as a production service or a substitute for qualified professional judgment.
    </p>

    <h2 className="text-3xl font-bold pt-4">Use carefully</h2>
    <ul className="list-disc pl-6 space-y-2">
      <li>Expect incomplete features, dummy data, breaking changes, errors, downtime, and inaccurate or biased AI output.</li>
      <li>Do not use the alpha with confidential, personal, regulated, employer-sensitive, or high-stakes data.</li>
      <li>Do not rely on generated scenarios, scores, feedback, or suggested resources for medical, legal, financial, hiring, safety, or other consequential decisions.</li>
      <li>You are responsible for reviewing any output and for complying with the rules that apply to your own use.</li>
    </ul>

    <h2 className="text-3xl font-bold pt-4">Open-source license</h2>
    <p>
      Use, copying, modification, and distribution of the repository are governed by the <a href="https://github.com/robotjaol/deepthink-gamma/blob/master/LICENSE" target="_blank" rel="noreferrer" className="text-light-accent dark:text-dark-accent font-semibold">MIT License</a>, including its “as is” warranty and liability disclaimer. This notice does not add a commercial subscription, support commitment, or service-level promise.
    </p>
  </StaticPageLayout>
);

export default TermsOfServicePage;
