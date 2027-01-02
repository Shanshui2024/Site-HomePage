# 山水小记 · Home_v5

Vue 3 + TypeScript + Vite 个人名片。项目、友链、游戏、番剧和留言在弹窗中打开，博客和社交账号直接外链。

## 修改入口

日常更新只需打开 [src/content/](src/content/)。`zh` 是中文，`en` 是英文。

| 想改什么 | 打开哪个文件 | 修改位置 |
| --- | --- | --- |
| 备案号、页脚链接、底部说明 | [footer.ts](src/content/footer.ts) | `footerLinks`、`footerNote` |
| 名字、个签、头像、自我介绍、表情 | [site.ts](src/content/site.ts) | `card` |
| 搜索标题、描述、关键词、头像 Alt、站点网址 | [site.ts](src/content/site.ts) | `seo` |
| 博客、社交账号、邮箱、终端资料 | [site.ts](src/content/site.ts) | `links`、`terminal` |
| 朋友和组织 | [friends.ts](src/content/friends.ts) | `friends`、`organizations` |
| 项目展示 | [projects.ts](src/content/projects.ts) | `catalog` |
| 游戏和番剧 | [favorites.ts](src/content/favorites.ts) | `games`、`anime` |

## 增删页脚链接

在 [footer.ts](src/content/footer.ts) 的 `footerLinks` 数组中，每个链接占一行。例如：

```ts
{ label: '链接文字', href: 'https://example.com/' },
```

上下移动整行即可调整顺序，行首加 `//` 可临时隐藏。链接自动在新标签页打开，关闭 JavaScript 时也能看到同一份链接。无需改 Vue 模板或 `index.html`。版权年份自动更新，署名跟随 `site.ts` 中的 `alias` 和 `name`。

## 友链和项目

友链分为朋友和组织，每次打开各组分别随机排序，每页 2 列、最多 6 个链接。图标放在 `public/friends/`，条目中填写 `avatar: './friends/文件名.webp'` 或图片网址。省略头像或加载失败时显示名字的首字。

项目按数组顺序展示。`repo` 填个人仓库名或 `组织名/仓库名`（例如 `AxT-Team/AxTBot`），`name` 是项目名，`short` 是可选的导航短名，`lead`、`summary` 分别是简介和详情，`stack` 是技术栈。可选的 `demo`、`docs` 分别指向在线演示和项目文档。

加上 `hidden: true` 可暂时隐藏项目。截图放在 `public/projects/`，`preview.image` 写 `./projects/文件名.webp`，`preview.caption` 写中英文图注。`plugin`、`install` 是插件示例和安装日志两种专用预览。

## 游戏与番剧

在 [favorites.ts](src/content/favorites.ts) 的 `games` 或 `anime` 数组里添加条目。只需填 `title`，其他字段可以省略。`title` 和 `note` 都能写普通字符串或 `{ zh: '中文', en: 'English' }`。留空的数组会显示「清单整理中」。

```ts
games: [
  { title: '游戏名', cover: './covers/game.webp', url: 'https://example.com/' }
],
anime: [
  { title: '番剧名' }
]
```

图片放到 `public/covers/`，游戏用 16:9 横图，番剧用 3:4 竖图。也可以填写图片网址。

## 页面和样式

- [src/components/](src/components/) 是各区域的 Vue 组件，[src/styles/](src/styles/) 是样式。`global.css` 管主题和卡片外框，`home.css` 管名片正面，`footer.css` 管页脚。
- `public/avatar.webp` 是方形头像，`public/favicon.ico` 是浏览器标签图标。
- [index.html](index.html) 是页面骨架，搜索和分享预览信息会在构建时从 [site.ts](src/content/site.ts) 的 `seo` 自动填入。
- 右上角的叶子开关控制省电模式。按反引号键或点卡片右下角的终端图标可以打开旧版终端。

## 搜索与分享

- 标题、描述、关键词、头像 Alt 和站点网址都集中在 [site.ts](src/content/site.ts) 的 `seo` 里，描述建议保持 50-160 个字符。换域名时只改 `seo.url` 即可。
- 构建时会生成一份和名片一致的静态内容（含 H1、简介、头像和链接），不执行 JS 的爬虫也能读到；Vue 加载后会接管页面，所以不会出现重复的 H1。
- `robots.txt` 和 `sitemap.xml` 会在构建时按 `seo.url` 自动生成到 `dist/`，不需要手动维护。
- 打开 JavaScript 时，中文、英文切换会同步更新 `<html lang>`；静态页面默认是 `zh-CN`。

## 本地与部署

使用 Node.js 22 或 24，首次运行 `npm ci`，然后运行 `npm run dev`。`npm run build` 会先检查类型，再生成 `dist/`。可用 `npm run preview` 预览构建产物。

EdgeOne Pages 选 `home_v5` 分支，根目录为仓库根目录，构建命令 `npm run build`，输出目录 `dist`。名片本身不需要后端或数据库。

## 可选服务

Waline 和 Umami 分别启用，默认都关闭。在 EdgeOne Pages 的生产环境设置下列变量后重新部署。预览环境无需配置。要在本地调试留言板，按 `.env.example` 在项目根目录创建 `.env.local`，然后重启开发服务。

| 变量 | 填什么 |
| --- | --- |
| `VITE_WALINE_URL` | Waline 服务的公开地址。未填时展示邮件入口。所有留言固定使用 `/guestbook` 标识。 |
| `VITE_UMAMI_SCRIPT` | Umami 统计代码中 `src` 的完整地址。 |
| `VITE_UMAMI_ID` | 统计代码中 `data-website-id` 的值。脚本地址和站点 ID 缺一项就不加载统计。 |
| `VITE_UMAMI_HOSTS` | 可选。默认只统计 `shanshui.site` 和 `www.shanshui.site`。换域名时填写正式域名，用英文逗号分隔，不带协议、端口或路径。 |

Umami 只在生产模式构建且访问域名匹配时加载。开发服务器、本地预览和 EdgeOne 临时预览域名默认不计入统计。

`VITE_` 变量会出现在浏览器中，不要放密码、管理令牌或数据库连接串。不要把 `.env.local`、证书私钥或数据库备份放进 `public/`，该目录会直接发布。
