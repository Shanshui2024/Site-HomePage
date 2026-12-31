// 页脚按这里的顺序显示。每行一个链接，临时隐藏时在行首加 // 即可。
export const footerLinks: { label: string; href: string }[] = [
  { label: '辽ICP备2026032899号-1', href: 'https://beian.miit.gov.cn/' },
  { label: '萌ICP备20240009号', href: 'https://icp.gov.moe/20240009.html' },
]

// 版权年份自动更新，署名取自 site.ts 中的 alias 和 name。
export const footerNote = {
  zh: '此网站为AI作品，本人还在学习前端知识',
  en: 'Made with AI while I learn frontend development.',
}
