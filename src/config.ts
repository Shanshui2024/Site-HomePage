export interface LinkItem {
  key: string
  value: string
  href: string
  external: boolean
}

export interface FriendItem {
  name: string
  url: string
}

export const card = {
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
  about: [
    '热爱编程，专注于 Python。',
    '喜欢探索新技术，分享技术心得，',
    '致力于构建高效的应用程序。'
  ],
  stack: ['Vue.js', 'Python', 'TypeScript', 'Next.js'],
  links: [
    { key: 'blog', value: 'https://blog.shanshui.site/', href: 'https://blog.shanshui.site/', external: true },
    { key: 'github', value: '@Shanshui2024', href: 'https://github.com/Shanshui2024', external: true },
    { key: 'bilibili', value: '1774428726', href: 'https://space.bilibili.com/1774428726', external: true },
    { key: 'qq', value: '3381734705', href: 'https://qm.qq.com/cgi-bin/qm/qr?k=dtr3ehrAbxpNPlwWRFSxWD0Xi1YhNng0&jump_from=webapi&authKey=DtrSHXcGv8XW+T56PKQ2IcDgvKYCW+AKegdB0+oXTLpbqFnKEBYboHwyKjNMNLtF', external: true },
    { key: 'mail', value: '3381734705@qq.com', href: 'mailto:3381734705@qq.com', external: false }
  ] satisfies LinkItem[],
  friends: [
    { name: '山水画路社区', url: 'https://org.shanshui.site/' },
    { name: '穸阑隐阁文学社', url: 'https://xlyg.fun/' },
    { name: 'Cay的小屋', url: 'https://www.caynet.cn/' },
    { name: 'Shuakami | 速冻饺子', url: 'https://sdjz.wiki/' },
    { name: 'XiaoXian', url: 'https://xiaoxian.org/' },
    { name: '幻歆的博客', url: 'https://blog.huanxinbot.com/' },
    { name: 'Uapis', url: 'https://uapis.cn/' },
    { name: 'AxT', url: 'https://www.axtn.net/' },
    { name: 'Minsecrus.', url: 'https://minsecrus.github.io/' },
    { name: '辞入森川', url: 'https://yuluo.xyz' }
  ] satisfies FriendItem[],
  year: 2026,
  owner: 'Shanshui-山重水复',
  siteName: '山水小记',
  aiLabel: '此网站为AI作品，本人还在学习前端知识',
  icp: '辽ICP备2026032899号-1',
  icpUrl: 'https://beian.miit.gov.cn/'
}
