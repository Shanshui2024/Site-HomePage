# 山水小记 · Home_v5

Vue 3 + TypeScript + Vite 个人名片。项目、友链、游戏、番剧和留言在弹窗中打开，博客和社交账号直接外链。

## 修改名片

- `src/config.ts`：名字、个签、链接、友链、备案信息和终端资料。
- `src/projects.ts`：按数组顺序展示项目。`repo` 填个人仓库名或 `组织名/仓库名`（例如 `AxT-Team/AxTBot`），`name` 是项目名，`short` 是可选的导航短名，`lead`、`summary` 分别是简介和详情，`stack` 是技术栈。可选的 `demo`、`docs` 分别指向在线演示和项目文档。
- 加上 `hidden: true` 可暂时隐藏项目，删除这一行即可恢复。新增带截图的项目时，把截图放到 `public/projects/`，在 `preview.image` 写 `./projects/文件名.webp`，`preview.caption` 写中英文图注。`plugin`、`install` 是插件示例和安装日志两种专用预览。
- 在 `src/config.ts` 的 `friends` 里放朋友，`organizations` 里放组织。每次打开友链时各组独立随机排序，每页 2 列，最多 6 个链接。图标放在 `public/friends/`，在对应友链中填写 `avatar: './friends/文件名.webp'`，也可以直接填图片网址。缺图或加载失败时显示名字的首字。
- `public/avatar.webp`：替换成自己的方形头像。`public/favicon.ico` 是浏览器标签图标。
- `src/Home.vue`：自我介绍和表情。`src/home.css` 控制照片、贴纸和排版，`src/style.css` 控制卡片外框和主题颜色。
- `index.html`：搜索和分享预览信息。换域名、站名或联系方式时同步修改。

右上角的叶子开关控制省电模式。按反引号键或点卡片右下角的终端图标可以打开旧版终端。

## 游戏与番剧

在 `src/favorites.ts` 的 `games`（游戏）或 `anime`（番剧）数组里添加条目。只需填 `title`，其他字段可以省略。`title` 和 `note` 都能写普通字符串或 `{ zh: '中文', en: 'English' }`。留空的数组会显示「清单整理中」。

```ts
games: [
  { title: '游戏名', note: '我为什么喜欢它', cover: './covers/game.webp', url: 'https://example.com/' }
],
anime: [
  { title: '番剧名' }
]
```

图片放到 `public/covers/`，游戏用 16:9 横图，番剧用 3:4 竖图。也可以填写图片网址。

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
