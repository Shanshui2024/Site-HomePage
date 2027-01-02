// 名片正面。zh 和 en 分别是中文、英文模式下显示的内容。
export const card = {
  siteName: '山水小记',
  name: '山重水复',
  alias: 'Shanshui',
  avatar: './avatar.webp',
  since: '2025-07-29T11:15:29+08:00',
  hello: { zh: '泥嚎，我是', en: 'Hey, I’m' },
  intro: {
    zh: { before: '一个喜欢折腾的 ', highlight: 'Python', after: ' 初学者。' },
    en: { before: 'A curious ', highlight: 'Python', after: ' beginner.' },
  },
  signature: { zh: '写点小工具，偶尔也写写博客。', en: 'I build little tools and blog about them.' },
  moods: ['( •̀ ω •́ )✧', '(˶ᵔ ᵕ ᵔ˶)', '٩(ˊᗜˋ*)و', '(｡•̀ᴗ-)✧', 'Z z z . . .'],
}

// 搜索与分享预览。index.html 里的标题、描述、关键词、Canonical、Open Graph、Twitter Card
// 以及 JSON-LD 都会在构建时从这里自动填入，改这里就够了。
// 描述建议保持在 50-160 个字符之间（中文和标点都算一个字符）。
const siteUrl = 'https://shanshui.site/'
export const seo = {
  url: siteUrl,
  title: `${card.siteName} · ${card.alias}-${card.name}`,
  description: '山水小记是 Shanshui-山重水复的个人名片与主页：一个喜欢折腾的 Python 初学者，写点小工具、偶尔写写博客，也记录沿途的风景。这里有我的项目、友链和联系方式。',
  keywords: '山水小记,山重水复,Shanshui,个人名片,个人主页,Python,Web开发,个人博客',
  avatarAlt: '银发蓝焰、带猫耳的动漫风头像插画',
  image: new URL(card.avatar.replace(/^\.\//, ''), siteUrl).href,
}

// 名片按钮和终端共用这些链接。value 是终端显示的文字，href 是点击后的地址。
const email = '3381734705@qq.com'
const blogUrl = 'https://blog.shanshui.site/'

export const links = {
  blog: { value: blogUrl, href: blogUrl, external: true },
  github: { value: '@Shanshui2024', href: 'https://github.com/Shanshui2024', external: true },
  bilibili: { value: '1774428726', href: 'https://space.bilibili.com/1774428726', external: true },
  qq: {
    value: '3381734705',
    href: 'https://qm.qq.com/cgi-bin/qm/qr?k=dtr3ehrAbxpNPlwWRFSxWD0Xi1YhNng0&jump_from=webapi&authKey=DtrSHXcGv8XW+T56PKQ2IcDgvKYCW+AKegdB0+oXTLpbqFnKEBYboHwyKjNMNLtF',
    external: true,
  },
  mail: { value: email, href: `mailto:${email}`, external: false },
}

// 右下角的终端彩蛋。
export const terminal = {
  host: 'shanshui@site',
  path: '~/card',
  greeting: {
    zh: `${card.siteName} — 记一点代码，记一点日常。`,
    en: 'Shanshui Notes · A little code, a little life.',
  },
  profile: [
    ['name', `${card.alias}-${card.name}`],
    ['role', 'Python 初学者'],
    ['site', `${card.siteName} · https://shanshui.site/`],
    ['type', '个人非经营性站点'],
  ],
  profileEn: [
    ['name', card.alias],
    ['role', 'Python beginner'],
    ['site', 'Shanshui Notes · https://shanshui.site/'],
    ['type', 'Personal, non-commercial'],
  ],
  about: ['Python 初学者，也在慢慢学前端。', '写点小工具，偶尔把折腾的过程记在博客里。'],
  aboutEn: ['Learning Python and finding my way around the web.', 'I build little tools and write about them on my blog.'],
  stack: ['Vue.js', 'Python', 'TypeScript', 'Next.js'],
}
