type Label = { zh: string; en: string }

interface Project {
  repo: string
  name: string
  hidden?: boolean
  short?: string
  lead: Label
  summary: Label
  stack: string[]
  preview: { image: string; caption: Label } | 'plugin' | 'install'
  demo?: string
  docs?: string
}

// 按数组顺序展示。添加 hidden: true 可以临时隐藏项目。
const catalog: Project[] = [
  {
    repo: 'TrMenu-Generator',
    hidden: true,
    name: 'TrMenu Generator',
    short: 'TrMenu',
    lead: { zh: 'Minecraft 服务器的可视化菜单编辑器。', en: 'A visual menu editor for Minecraft servers.' },
    summary: {
      zh: '把物品排进格子，配好点击动作，右边就能看到生成的 YAML。已有的菜单也可以导入接着改。',
      en: 'Arrange items, set click actions and preview the YAML as you go. You can also import an existing menu.'
    },
    stack: ['TypeScript', 'Next.js', 'React'],
    preview: {
      image: './projects/trmenu-layout.webp',
      caption: { zh: 'TrMenu 生成器 · 布局设计', en: 'TrMenu Generator · Layout editor' }
    },
    demo: 'https://trmenu-generator.vercel.app/'
  },
  {
    repo: 'Site-MyselfStatus',
    hidden: true,
    name: 'Myself Status Live',
    short: 'Myself Status',
    lead: { zh: '同屏查看我的心率和电脑上的当前应用。', en: 'My heart rate and active app, side by side.' },
    summary: {
      zh: '小米手环通过蓝牙把心率传给家里的 Ubuntu 服务器，Windows 客户端上报当前应用。网页每秒更新一次。',
      en: 'My server reads a Mi Band over Bluetooth. A Windows client reports the active app. Both update every second.'
    },
    stack: ['Rust', 'Axum', 'JavaScript'],
    preview: {
      image: './projects/myself-status.webp',
      caption: { zh: 'Myself Status Live · 示例数据', en: 'Myself Status Live · Sample data' }
    }
  },
  {
    repo: 'AxT-Team/AxTBot',
    name: 'AxTBot',
    lead: { zh: '基于 QQ 官方 API 的 Python 机器人框架。', en: 'A Python bot framework for the official QQ API.' },
    summary: {
      zh: '用装饰器把命令绑定到函数，处理群聊、私聊和按钮事件。插件可以放在本地，也可以通过 PyPI 安装。',
      en: 'Bind commands to Python functions and handle group chats, direct messages and button clicks. Load plugins locally or from PyPI.'
    },
    stack: ['Python', 'FastAPI', 'Pydantic'],
    preview: 'plugin',
    docs: 'https://docs.axtn.net/axtbot/'
  },
  {
    repo: '25Cloud/TuraIDC',
    name: '25Cloud / TuraIDC',
    short: 'TuraIDC',
    lead: { zh: '面向云服务商的开源业务与计费系统。', en: 'Open-source cloud billing and operations.' },
    summary: {
      zh: '客户付款后，系统自动开通云服务器。服务商可以在后台管理套餐、对账和处理工单。',
      en: 'Provision servers after payment, manage plans, reconcile bills and handle support tickets.'
    },
    stack: ['PHP', 'Laravel', 'Vue 3'],
    preview: {
      image: './projects/turaidc-catalog.webp',
      caption: { zh: '二五云 · 商品选购页', en: '25Cloud · Product catalog' }
    },
    demo: 'https://demo.turaidc.com/',
    docs: 'https://docs.turaidc.com/'
  },
  {
    repo: 'Repo-Archive',
    hidden: true,
    name: 'Auto-Update',
    lead: { zh: '给教室电脑写的批量装机脚本。', en: 'A batch installer for our classroom PC.' },
    summary: {
      zh: '寒暑假重装系统，开学就得重装教学软件。我把希沃白板、鸿合展台驱动和 WPS 列成清单，让脚本逐个装好。',
      en: 'After a school break and a PC reset, this script reinstalls our teaching tools, including Seewo Whiteboard and WPS Office.'
    },
    stack: ['Python', 'Requests', 'Beautiful Soup'],
    preview: 'install'
  }
]

export const projects = catalog.filter(project => !project.hidden)
