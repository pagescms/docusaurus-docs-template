module.exports = {
  title: 'Field guide',
  url: 'https://example.org',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  presets: [
    ['classic', {
      blog: false,
      docs: { routeBasePath: '/', sidebarPath: './sidebars.js' },
    }],
  ],
  themeConfig: { navbar: { title: 'Field guide' } },
}
