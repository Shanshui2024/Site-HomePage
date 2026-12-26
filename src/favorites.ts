type Text = string | { zh: string; en: string }

interface Favorite {
  title: Text
  note?: Text
  cover?: string
  url?: string
}

// Only the title is required. See README.md for an example.
export const favorites: Record<'games' | 'anime', Favorite[]> = {
  games: [
    {
      title: { zh: '明日方舟：终末地', en: 'Arknights: Endfield' },
      cover: './covers/endfield.webp',
      url: 'https://endfield.hypergryph.com/'
    },
    {
      title: { zh: '我的世界', en: 'Minecraft' },
      cover: './covers/minecraft.webp',
      url: 'https://www.minecraft.net/zh-hans/about-minecraft'
    },
    {
      title: { zh: '原神', en: 'Genshin Impact' },
      cover: './covers/genshin.webp',
      url: 'https://ys.mihoyo.com/'
    },
    {
      title: 'Phigros',
      cover: './covers/phigros.webp',
      url: 'https://www.taptap.cn/app/165287'
    }
  ],
  anime: [
    {
      title: { zh: '擅长捉弄的高木同学', en: 'Teasing Master Takagi-san' },
      note: { zh: '西片今天能扳回一局吗？', en: 'Will Nishikata finally get the better of Takagi today?' },
      cover: './covers/takagi.webp',
      url: 'https://www.bilibili.com/bangumi/media/md28235860'
    },
    {
      title: { zh: '老夫老妻重返青春', en: 'Grandpa and Grandma Turn Young Again' },
      note: { zh: '一颗苹果，让相伴几十年的老两口又变回了年轻人。', en: 'One apple gives a couple a second shot at youth after decades together.' },
      cover: './covers/grandparents.webp',
      url: 'https://www.bilibili.com/bangumi/media/md21231488'
    },
    {
      title: { zh: '猫之茗', en: 'The Cat’s Tea' },
      note: { zh: '茉莉误入茗族大陆，遇见了龙井、普洱和祁红。', en: 'Jasmine lands in a world where her new friends are all named after teas.' },
      cover: './covers/cats-tea.webp',
      url: 'https://www.bilibili.com/bangumi/media/md28223054'
    },
    {
      title: { zh: '命运拳台', en: 'Ringing Fate' },
      note: { zh: '为了找回记忆，阿肝驾驶着禁忌机甲走上拳台。', en: 'A Gan enters the ring in a forbidden mech to recover her memories.' },
      cover: './covers/ringing-fate.webp',
      url: 'https://www.bilibili.com/bangumi/media/md28235362'
    },
    {
      title: { zh: '伍六七之记忆碎片', en: 'Scissor Seven: Memory Fragments' },
      note: { zh: '伍六七重返玄武国，寻找伙伴，也拼起自己的过去。', en: 'Seven returns to Xuanwu to find his friends and piece together his past.' },
      cover: './covers/seven.webp',
      url: 'https://www.bilibili.com/bangumi/media/md22580805'
    }
  ]
}

export function localize(text: Text, lang: 'zh' | 'en') {
  return typeof text === 'string' ? text : text[lang]
}
