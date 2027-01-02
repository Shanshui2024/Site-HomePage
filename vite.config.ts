import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { h, type VNode } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faBilibili, faGithub, faQq } from '@fortawesome/free-brands-svg-icons'
import { footerLinks, footerNote } from './src/content/footer'
import { card, links, seo } from './src/content/site'

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function brandIcon(definition: IconDefinition) {
  const [width, height, , , data] = definition.icon
  const path = Array.isArray(data) ? data.join(' ') : data
  // Font Awesome 按原始宽高比显示图标（例如 QQ 是 448×512），这里保持一致。
  return h('svg', {
    class: `svg-inline--fa fa-${definition.iconName}`,
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: `0 0 ${width} ${height}`,
    width: `${width / height}em`,
    height: '1em',
    role: 'img',
    'aria-hidden': 'true',
    focusable: 'false',
  }, [h('path', { fill: 'currentColor', d: path })])
}

function lineIcon(size: number, paths: VNode[]) {
  return h('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    width: size,
    height: size,
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': '2',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
    focusable: 'false',
  }, paths)
}

// 首页的静态占位。没有 JS 或爬虫抓取时看到的是这份完整内容；Vue 挂载后会接管 #app。
// 它和 Home.vue、App.vue、SiteFooter.vue 使用同一份内容和同一套样式，改内容不需要动这里。
function staticCard() {
  const socials = [
    { title: 'GitHub', href: links.github.href, external: true, icon: brandIcon(faGithub) },
    { title: '哔哩哔哩', href: links.bilibili.href, external: true, icon: brandIcon(faBilibili) },
    { title: 'QQ', href: links.qq.href, external: true, icon: brandIcon(faQq) },
    {
      title: '发邮件',
      href: links.mail.href,
      external: false,
      icon: lineIcon(25, [
        h('rect', { width: 20, height: 16, x: 2, y: 4, rx: 2 }),
        h('path', { d: 'm22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7' }),
      ]),
    },
  ]
  const arrow = lineIcon(20, [
    h('path', { d: 'M7 7h10v10' }),
    h('path', { d: 'M7 17 17 7' }),
  ])
  const star = h('svg', {
    xmlns: 'http://www.w3.org/2000/svg',
    viewBox: '0 0 24 24',
    fill: '#ffda36',
    stroke: 'currentColor',
    'stroke-width': '1.4',
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    'aria-hidden': 'true',
  }, [
    h('polygon', { points: '12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' }),
  ])

  return h('div', { class: 'site' }, [
    h('main', { class: 'card', 'aria-labelledby': 'name' }, [
      h('header', { class: 'card-head' }, [
        h('a', { class: 'brand', href: './' }, [
          h('span', { class: 'pixel', 'aria-hidden': 'true' }),
          card.siteName,
        ]),
      ]),
      h('div', { class: 'identity', style: { '--dx': '0px', '--dy': '0px' } }, [
        h('div', { class: 'portrait' }, [
          h('div', { class: 'print' }, [
            h('img', {
              src: card.avatar,
              alt: seo.avatarAlt,
              width: 640,
              height: 640,
              fetchpriority: 'high',
              decoding: 'async',
            }),
            h('div', { class: 'caption' }, [
              h('span', { class: 'signature' }, card.alias),
              h('i', { 'aria-hidden': 'true' }),
            ]),
          ]),
          h('div', { class: 'tape', 'aria-hidden': 'true' }),
          // 和 Vue 里的按钮一样居中显示表情，只是没有 JS 时不能点击。
          h('span', {
            class: 'mood',
            'aria-hidden': 'true',
            style: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
          }, card.moods[0]),
          h('div', { class: 'sticker', 'aria-hidden': 'true' }, [star, h('i')]),
          h('i', { class: 'spark', 'aria-hidden': 'true' }),
        ]),
        h('div', { class: 'intro' }, [
          h('div', { class: 'greeting' }, [card.hello.zh, h('i', { 'aria-hidden': 'true' })]),
          h('h1', { id: 'name' }, [card.name, h('span', '.')]),
          h('p', { class: 'bio' }, [
            card.intro.zh.before,
            h('strong', card.intro.zh.highlight),
            card.intro.zh.after,
            h('br'),
            card.signature.zh,
          ]),
          h('div', { class: 'links' }, [
            h('a', { class: 'primary', href: links.blog.href, target: '_blank', rel: 'noopener noreferrer' }, [
              '我的博客',
              arrow,
            ]),
            ...socials.map(social => h('a', {
              class: 'social',
              href: social.href,
              target: social.external ? '_blank' : undefined,
              rel: 'noopener noreferrer',
              'aria-label': social.title,
              'data-tip': social.title,
            }, [social.icon])),
          ]),
        ]),
      ]),
      // 占住底栏的高度，Vue 接管时名片不会上下跳一下。
      h('div', { class: 'card-foot', 'aria-hidden': 'true' }),
    ]),
    h('footer', { class: 'credits' }, [
      h('span', `© ${new Date().getFullYear()} ${card.alias}-${card.name}`),
      h('div', { class: 'footer-links' }, footerLinks.map(link =>
        h('a', { href: link.href, target: '_blank', rel: 'noopener noreferrer' }, link.label),
      )),
      h('small', footerNote.zh),
    ]),
  ])
}

function structuredData() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${seo.url}#person`,
    mainEntityOfPage: seo.url,
    name: `${card.alias}-${card.name}`,
    alternateName: [card.name, card.alias],
    url: seo.url,
    image: seo.image,
    jobTitle: 'Python 初学者',
    description: seo.description,
    knowsAbout: ['Python', 'Web 开发', '前端'],
    email: links.mail.value,
    sameAs: [links.github.href, links.bilibili.href, links.blog.href],
  }
}

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'seo-head',
      async transformIndexHtml(html) {
        const values: Record<string, string> = {
          'seo-title': seo.title,
          'seo-description': seo.description,
          'seo-keywords': seo.keywords,
          'seo-url': seo.url,
          'seo-image': seo.image,
          'seo-avatar-alt': seo.avatarAlt,
        }
        let output = html
        for (const [key, value] of Object.entries(values)) {
          output = output.replaceAll(`<!--${key}-->`, () => escapeHtml(value))
        }
        const jsonLd = JSON.stringify(structuredData(), null, 2).replace(/</g, '\\u003c')
        output = output.replace('<!--seo-jsonld-->', () =>
          `<script type="application/ld+json">\n${jsonLd}\n  </script>`)
        const fallback = await renderToString(staticCard())
        return output.replace('<!--app-fallback-->', () => fallback)
      },
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap.xml', seo.url).href}\n`,
        })
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            '  <url>',
            `    <loc>${escapeHtml(seo.url)}</loc>`,
            `    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>`,
            '  </url>',
            '</urlset>',
            '',
          ].join('\n'),
        })
      },
    },
  ],
  base: './',
})
