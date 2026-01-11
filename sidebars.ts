import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.
 */
const sidebars: SidebarsConfig = {
  // Manually defined sidebar for better control
  docsSidebar: [
    'index', // Introduction
    {
      type: 'category',
      label: 'Deeproof Protocol',
      items: [
        'protocol/problem',
        'protocol/solution',
        'protocol/mechanism',
        'protocol/features',
        'protocol/philosophy',
      ],
      collapsed: true,
    },
    'use-cases',
    'features',
    'user-flow',
    {
      type: 'category',
      label: 'Architecture',
      items: [
        'architecture/system-architecture',
        'architecture/optimistic-zk-tls',
        'architecture/zk-tls-flow',
        'architecture/circuit-model',
      ],
      collapsed: false,
    },
    'protocol/roadmap',
    'smart-contracts',
    'glossary',
  ],
};

export default sidebars;
