import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { footerLinks } from './src/content/footer'
import { card } from './src/content/site'

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'noscript-footer',
      async transformIndexHtml(html) {
        // 静态页面和 Vue 页脚共用同一份链接，交给 Vue 转义文字和网址。
        const links = footerLinks.flatMap(({ label, href }) => [
          ' · ',
          h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, label),
        ])
        const footer = await renderToString(h('p', [card.siteName, ...links]))
        return html.replace('<!-- footer-links -->', () => footer)
      },
    },
  ],
  base: './'
})
