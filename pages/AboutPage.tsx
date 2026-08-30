import React from 'react';
import StaticPageLayout from '../components/layout/StaticPageLayout';

const AboutPage: React.FC = () => {
  return (
    <StaticPageLayout title="About DeepThink">
      <p>
        DeepThink is an open-source Public Alpha exploring whether realistic practice scenarios can help people reflect on professional judgment and decision-making. The current repository is a functional prototype, not a mature learning platform or validated assessment product.
      </p>
      <h2 className="text-3xl font-bold pt-4">Our Mission</h2>
      <p>
        The project aims to make deliberate practice more accessible while being honest about the limits of AI-generated scenarios, scoring, and feedback. Prototype output can be incomplete, inaccurate, or biased and should not be used for high-stakes decisions.
      </p>
      <h2 className="text-3xl font-bold pt-4">Open-source development</h2>
      <p>
        Development happens in public on GitHub. The roadmap, architecture warnings, and contribution guidelines describe what exists today and where help is welcome. No company, research institution, customer base, or multidisciplinary team affiliation is implied.
      </p>
    </StaticPageLayout>
  );
};

export default AboutPage;
