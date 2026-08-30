import React from 'react';
import StaticPageLayout from '../components/layout/StaticPageLayout';
import { Bug, GitPullRequest, Map, Sparkles } from 'lucide-react';

const projectLinks = [
  {
    title: 'Browse Issues',
    description: 'See confirmed bugs, product questions, and work that needs investigation.',
    href: 'https://github.com/robotjaol/deepthink-gamma/issues',
    icon: Bug,
  },
  {
    title: 'Read the Contributing Guide',
    description: 'Review setup, pull request expectations, code quality, and security guidance.',
    href: 'https://github.com/robotjaol/deepthink-gamma/blob/master/CONTRIBUTING.md',
    icon: GitPullRequest,
  },
  {
    title: 'Explore the Roadmap',
    description: 'Understand the Public Alpha boundaries and the project’s longer-term direction.',
    href: 'https://github.com/robotjaol/deepthink-gamma/blob/master/ROADMAP.md',
    icon: Map,
  },
  {
    title: 'Find Good First Issues',
    description: 'Start with a focused issue intended to be approachable for a new contributor.',
    href: 'https://github.com/robotjaol/deepthink-gamma/labels/good%20first%20issue',
    icon: Sparkles,
  },
];

const CommunityPage: React.FC = () => (
  <StaticPageLayout title="Community & Contributors">
    <p>
      DeepThink is an open-source Public Alpha, not a company careers site. Contributions are welcome from people interested in safer AI architecture, learning design, accessibility, documentation, testing, and thoughtful product experiments.
    </p>

    <div className="grid md:grid-cols-2 gap-6 pt-8">
      {projectLinks.map(({ title, description, href, icon: Icon }) => (
        <a
          key={title}
          href={href}
          target="_blank"
          rel="noreferrer"
          className="block p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-light-accent dark:hover:border-dark-accent transition-colors"
        >
          <Icon className="text-light-accent dark:text-dark-accent mb-3" size={28} />
          <h2 className="text-2xl font-bold mb-2">{title}</h2>
          <p className="text-gray-600 dark:text-gray-400">{description}</p>
        </a>
      ))}
    </div>

    <h2 className="text-3xl font-bold pt-10 pb-4">Ways to contribute</h2>
    <ul className="list-disc pl-6 space-y-2">
      <li>Reproduce a bug and add concise evidence to an existing issue.</li>
      <li>Improve documentation, accessibility, tests, or developer experience.</li>
      <li>Propose a focused scenario or learning-design improvement with clear limitations.</li>
      <li>Review security-sensitive architecture without publishing exploitable details.</li>
    </ul>
    <p className="pt-4">
      Please open an issue before broad architectural work. Report vulnerabilities through the private process in the Security Policy, never in a public issue.
    </p>
  </StaticPageLayout>
);

export default CommunityPage;
