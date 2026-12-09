import { defineConfig } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  // 部署到 GitHub Pages 时取消注释并填写你的仓库地址：
  // site: 'https://your-username.github.io',
  // base: '/Blog',
  adapter: cloudflare(),
});