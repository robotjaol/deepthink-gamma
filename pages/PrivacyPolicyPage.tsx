import React from 'react';
import StaticPageLayout from '../components/layout/StaticPageLayout';

const PrivacyPolicyPage: React.FC = () => (
  <StaticPageLayout title="Alpha Privacy Notice">
    <p className="text-sm text-gray-500 dark:text-gray-400">Last reviewed: August 30, 2026</p>
    <p>
      DeepThink is an experimental open-source Public Alpha. This notice describes the prototype as it exists today; it is not a promise of production-grade privacy, security, availability, or data retention.
    </p>

    <h2 className="text-3xl font-bold pt-4">What stays in your browser</h2>
    <p>
      Some interface preferences and prototype state may remain in your browser through local storage, including theme, tour completion, and development-task data. Other screens use in-memory or bundled demo data. Clearing site data may remove locally stored state.
    </p>

    <h2 className="text-3xl font-bold pt-4">AI feature data</h2>
    <p>
      When you use AI-powered features, prompts and relevant content may be sent directly from your browser to Google Gemini. Depending on the feature, this may include scenario details, your selected answers and explanations, note text, task titles, or prior prototype results. Google’s handling of that data is governed by the Google services and account configuration used with the API key.
    </p>

    <h2 className="text-3xl font-bold pt-4">Do not submit sensitive data</h2>
    <p>
      Do not enter confidential or employer-sensitive information, personal data, credentials, trade secrets, regulated data, or information used for medical, legal, financial, employment, safety, or other high-stakes decisions. Use fictional or sanitized content when exploring the alpha.
    </p>

    <h2 className="text-3xl font-bold pt-4">Accounts and backend status</h2>
    <p>
      Authentication is currently simulated and much of the Supabase integration is incomplete. Signup and password-reset screens are prototype interactions, not production account services. Do not reuse a real password. Some partial Supabase and payment scaffolding exists in the repository but should not be treated as an operational production service.
    </p>

    <h2 className="text-3xl font-bold pt-4">Current limitations</h2>
    <p>
      The current alpha does not claim to train its own AI models, guarantee confidentiality, provide verified deletion or export workflows, or offer a production-ready data lifecycle. Before any real deployment, the project needs server-side AI access, real authentication and authorization, validated storage policies, retention controls, abuse protections, and security testing.
    </p>

    <p className="pt-4">
      For non-sensitive questions about this notice, contact <a href="mailto:robotjaol@gmail.com" className="text-light-accent dark:text-dark-accent font-semibold">robotjaol@gmail.com</a>. Report vulnerabilities through the private process in the repository Security Policy, not by public issue.
    </p>
  </StaticPageLayout>
);

export default PrivacyPolicyPage;
