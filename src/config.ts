export interface LinkItem {
  key: string
  value: string
  href: string
  external: boolean
}

export interface FriendItem {
  name: string
  url: string
  avatar?: string
}

export const card = {
  name: '山重水复',
  alias: 'Shanshui',
  since: '2025-07-29T11:15:29+08:00',
  hello: { zh: '泥嚎，我是', en: 'Hey, I’m' },
  signature: { zh: '写点小工具，偶尔也写写博客。', en: 'I build little tools and blog about them.' },
  host: 'shanshui@site',
  shell: 'zsh',
  path: '~/card',
  greeting: '山水小记 — 记一点代码，记一点日常。',
  avatar: './avatar.webp',
  profile: [
    ['name', 'Shanshui-山重水复'],
    ['role', 'Python 初学者'],
    ['site', '山水小记 · https://shanshui.site/'],
    ['type', '个人非经营性站点']
  ],
  profileEn: [
    ['name', 'Shanshui'], ['role', 'Python beginner'],
    ['site', 'Shanshui Notes · https://shanshui.site/'], ['type', 'Personal, non-commercial']
  ],
  about: ['Python 初学者，也在慢慢学前端。', '写点小工具，偶尔把折腾的过程记在博客里。'],
  aboutEn: ['Learning Python and finding my way around the web.', 'I build little tools and write about them on my blog.'],
  stack: ['Vue.js', 'Python', 'TypeScript', 'Next.js'],
  links: [
    { key: 'blog', value: 'https://blog.shanshui.site/', href: 'https://blog.shanshui.site/', external: true },
    { key: 'github', value: '@Shanshui2024', href: 'https://github.com/Shanshui2024', external: true },
    { key: 'bilibili', value: '1774428726', href: 'https://space.bilibili.com/1774428726', external: true },
    { key: 'qq', value: '3381734705', href: 'https://qm.qq.com/cgi-bin/qm/qr?k=dtr3ehrAbxpNPlwWRFSxWD0Xi1YhNng0&jump_from=webapi&authKey=DtrSHXcGv8XW+T56PKQ2IcDgvKYCW+AKegdB0+oXTLpbqFnKEBYboHwyKjNMNLtF', external: true },
    { key: 'mail', value: '3381734705@qq.com', href: 'mailto:3381734705@qq.com', external: false }
  ] satisfies LinkItem[],
  friends: [
    { name: 'Cay的小屋', url: 'https://www.caynet.cn/', avatar: './friends/cay.webp' },
    { name: 'Shuakami | 速冻饺子', url: 'https://sdjz.wiki/', avatar: './friends/shuakami.webp' },
    { name: 'XiaoXian', url: 'https://xiaoxian.org/', avatar: './friends/xiaoxian.webp' },
    { name: '幻歆的博客', url: 'https://blog.huanxinbot.com/', avatar: './friends/huanxin.webp' },
    { name: 'Minsecrus.', url: 'https://minsecrus.github.io/', avatar: './friends/minsecrus.webp' },
    { name: '辞入森川', url: 'https://yuluo.xyz', avatar: './friends/yuluo.webp' }
  ] satisfies FriendItem[],
  organizations: [
    { name: '山水画路社区', url: 'https://org.shanshui.site/', avatar: './friends/shanshui.webp' },
    { name: '穸阑隐阁文学社', url: 'https://xlyg.fun/' },
    { name: 'Uapis', url: 'https://uapis.cn/', avatar: './friends/uapis.webp' },
    { name: 'AxT', url: 'https://www.axtn.net/', avatar: './friends/axt.webp' }
  ] satisfies FriendItem[],
  siteName: '山水小记',
  aiLabel: '此网站为AI作品，本人还在学习前端知识',
  icp: '辽ICP备2026032899号-1',
  icpUrl: 'https://beian.miit.gov.cn/'
}

export const blog = card.links.find(link => link.key === 'blog')!
export const github = card.links.find(link => link.key === 'github')!
export const mail = card.links.find(link => link.key === 'mail')!

// 这里只读取可公开的前端配置。预览构建也可能是生产模式，统计还需要匹配正式域名。
export const services = {
  waline: import.meta.env.VITE_WALINE_URL?.trim() || '',
  umamiScript: import.meta.env.VITE_UMAMI_SCRIPT?.trim() || '',
  umamiId: import.meta.env.VITE_UMAMI_ID?.trim() || '',
  umamiHosts: (import.meta.env.VITE_UMAMI_HOSTS?.trim() || 'shanshui.site,www.shanshui.site')
    .toLowerCase().split(/\s*,\s*/)
}
