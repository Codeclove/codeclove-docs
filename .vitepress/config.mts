import { defineConfig } from 'vitepress';

const SITE_URL = 'https://docs.codeclove.com';
const SITE_DESCRIPTION =
  'Official setup guides, system requirements, and shortcode reference for CodeClove School Management Pro & HR Press Pro self-hosted WordPress plugins.';
const OG_IMAGE = `${SITE_URL}/og-image.png`;

export default defineConfig({
  title: 'CodeClove Docs',
  description: SITE_DESCRIPTION,
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['CONTEXT.md', '**/CONTEXT.md'],
  sitemap: {
    hostname: SITE_URL,
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#2563eb' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'CodeClove Docs' }],
  ],
  transformHead({ pageData }) {
    if (pageData.isNotFound) return;

    let path = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '');
    if (path && !path.startsWith('/')) {
      path = `/${path}`;
    }
    const canonicalUrl = path ? `${SITE_URL}${path}` : `${SITE_URL}/`;
    const ogTitle = pageData.title
      ? `${pageData.title} | CodeClove Docs`
      : 'CodeClove Docs: Plugin Documentation & Setup Guides';
    const ogDescription =
      pageData.frontmatter?.description ||
      pageData.description ||
      SITE_DESCRIPTION;

    return [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: ogTitle }],
      ['meta', { property: 'og:description', content: ogDescription }],
      ['meta', { property: 'og:image', content: OG_IMAGE }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
      ['meta', { name: 'twitter:title', content: ogTitle }],
      ['meta', { name: 'twitter:description', content: ogDescription }],
      ['meta', { name: 'twitter:image', content: OG_IMAGE }],
    ];
  },
  markdown: {
    theme: { light: 'github-light', dark: 'github-dark' },
  },
  themeConfig: {
    logo: '/logo.svg',
    search: {
      provider: 'local',
    },
    nav: [
      { text: 'School Management Pro', link: '/school-management-pro/' },
      { text: 'HR Press', link: '/hr-press/' },
      { text: 'Live Demo', link: 'https://demo.codeclove.com', target: '_blank' },
      { text: 'CodeClove.com', link: 'https://codeclove.com', target: '_blank' },
    ],
    sidebar: {
      '/school-management-pro/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/school-management-pro/' },
            { text: 'Installation & Activation', link: '/school-management-pro/installation' },
          ],
        },
        {
          text: 'Academic Setup',
          items: [
            { text: 'Academic Sessions & Presets', link: '/school-management-pro/academic-setup' },
            { text: 'Timetable & Substitution', link: '/school-management-pro/timetable' },
          ],
        },
        {
          text: 'Students & Admissions',
          items: [
            { text: 'Student Admissions', link: '/school-management-pro/admissions' },
            { text: 'Student Directory & SIS', link: '/school-management-pro/student-directory' },
          ],
        },
        {
          text: 'Staff & Permissions',
          items: [
            { text: 'Staff & Faculty Management', link: '/school-management-pro/staff-management' },
            { text: 'Roles & Permissions (RBAC)', link: '/school-management-pro/roles-permissions' },
          ],
        },
        {
          text: 'Operations & Billing',
          items: [
            { text: 'Attendance Tracking', link: '/school-management-pro/attendance' },
            { text: 'Fee Management & Invoicing', link: '/school-management-pro/fee-management' },
          ],
        },
        {
          text: 'Configuration & Reference',
          items: [
            { text: 'SMS & Notifications', link: '/school-management-pro/notifications-sms' },
            { text: 'Settings & Identifiers', link: '/school-management-pro/settings-identifiers' },
            { text: 'Shortcode Reference', link: '/school-management-pro/shortcodes-reference' },
          ],
        },
      ],
      '/hr-press/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/hr-press/' },
            { text: 'Installation & Activation', link: '/hr-press/installation' },
          ],
        },
        {
          text: 'Organization & Staff',
          items: [
            { text: 'Organization & Departments', link: '/hr-press/organization-setup' },
            { text: 'Employee Directory', link: '/hr-press/employee-management' },
            { text: 'Shifts & Work Schedules', link: '/hr-press/shifts-schedules' },
          ],
        },
        {
          text: 'Time & Leave',
          items: [
            { text: 'Holiday Calendars', link: '/hr-press/holidays' },
            { text: 'Leave Management', link: '/hr-press/leave-management' },
            { text: 'Attendance Tracking', link: '/hr-press/attendance-tracking' },
          ],
        },
        {
          text: 'Payroll & Operations',
          items: [
            { text: 'Payroll & Payslips', link: '/hr-press/payroll' },
            { text: 'Company Announcements', link: '/hr-press/announcements' },
            { text: 'Reports & Exports', link: '/hr-press/reports' },
          ],
        },
        {
          text: 'Configuration & Reference',
          items: [
            { text: 'Settings & Email Notifications', link: '/hr-press/settings' },
            { text: 'Shortcode Reference', link: '/hr-press/shortcodes-reference' },
          ],
        },
      ],
    },
    footer: {
      message: 'WordPress plugins & themes by CodeClove.',
      copyright: 'Copyright © 2027 CodeClove. All rights reserved.',
    },
  },
});
