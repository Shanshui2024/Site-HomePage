export interface FriendItem {
  name: string
  url: string
  avatar?: string
}

// 每次打开友链时各组单独打乱顺序。没有头像时可以省略 avatar。
export const friends: FriendItem[] = [
  { name: 'Cay的小屋', url: 'https://www.caynet.cn/', avatar: './friends/cay.webp' },
  { name: 'Shuakami | 速冻饺子', url: 'https://sdjz.wiki/', avatar: './friends/shuakami.webp' },
  { name: 'XiaoXian', url: 'https://xiaoxian.org/', avatar: './friends/xiaoxian.webp' },
  { name: '幻歆的博客', url: 'https://blog.huanxinbot.com/', avatar: './friends/huanxin.webp' },
  { name: 'Minsecrus.', url: 'https://minsecrus.github.io/', avatar: './friends/minsecrus.webp' },
  { name: '辞入森川', url: 'https://yuluo.xyz', avatar: './friends/yuluo.webp' },
  { name: '米缸的技术站', url: 'https://miyoo.icu', avatar: './friends/migang.webp' },
]

export const organizations: FriendItem[] = [
  { name: 'Uapis', url: 'https://uapis.cn/', avatar: './friends/uapis.webp' },
  { name: 'AxT', url: 'https://www.axtn.net/', avatar: './friends/axt.webp' },
]
