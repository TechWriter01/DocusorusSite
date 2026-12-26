import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/DocusorusSite/blog',
    component: ComponentCreator('/DocusorusSite/blog', '7b7'),
    exact: true
  },
  {
    path: '/DocusorusSite/blog/ai-safety-basics',
    component: ComponentCreator('/DocusorusSite/blog/ai-safety-basics', '4c0'),
    exact: true
  },
  {
    path: '/DocusorusSite/blog/archive',
    component: ComponentCreator('/DocusorusSite/blog/archive', '27b'),
    exact: true
  },
  {
    path: '/DocusorusSite/blog/authors',
    component: ComponentCreator('/DocusorusSite/blog/authors', '3bc'),
    exact: true
  },
  {
    path: '/DocusorusSite/blog/tags',
    component: ComponentCreator('/DocusorusSite/blog/tags', '854'),
    exact: true
  },
  {
    path: '/DocusorusSite/blog/tags/ai',
    component: ComponentCreator('/DocusorusSite/blog/tags/ai', '427'),
    exact: true
  },
  {
    path: '/DocusorusSite/blog/tags/technical-writing',
    component: ComponentCreator('/DocusorusSite/blog/tags/technical-writing', '929'),
    exact: true
  },
  {
    path: '/DocusorusSite/blog/working-with-ai-writing-tools',
    component: ComponentCreator('/DocusorusSite/blog/working-with-ai-writing-tools', '0f7'),
    exact: true
  },
  {
    path: '/DocusorusSite/blog/write-for-the-question',
    component: ComponentCreator('/DocusorusSite/blog/write-for-the-question', 'fbe'),
    exact: true
  },
  {
    path: '/DocusorusSite/markdown-page',
    component: ComponentCreator('/DocusorusSite/markdown-page', '6dc'),
    exact: true
  },
  {
    path: '/DocusorusSite/my-react-page',
    component: ComponentCreator('/DocusorusSite/my-react-page', '462'),
    exact: true
  },
  {
    path: '/DocusorusSite/docs',
    component: ComponentCreator('/DocusorusSite/docs', '4d3'),
    routes: [
      {
        path: '/DocusorusSite/docs',
        component: ComponentCreator('/DocusorusSite/docs', 'f74'),
        routes: [
          {
            path: '/DocusorusSite/docs',
            component: ComponentCreator('/DocusorusSite/docs', 'e84'),
            routes: [
              {
                path: '/DocusorusSite/docs',
                component: ComponentCreator('/DocusorusSite/docs', '908'),
                exact: true,
                sidebar: "samplesSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/DocusorusSite/',
    component: ComponentCreator('/DocusorusSite/', '362'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
