import { defineConfig } from 'astro/config';
import icon from "astro-icon";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  output: 'static',
  site: 'https://www.yunaitang.top',
  integrations: [icon(), sitemap()],
});
