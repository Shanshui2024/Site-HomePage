# 山水小记 · Home_v5

Vue 3 + TypeScript + Vite 个人名片。友链和留言在弹窗中打开，博客和社交账号直接外链。

## 修改名片

- `src/config.ts`：名字、个签、链接、友链、备案信息和终端资料。
- `public/avatar.webp`：替换成自己的方形头像。`public/favicon.ico` 是浏览器标签图标。
- `src/Home.vue`：自我介绍和表情。`src/home.css` 控制照片、贴纸和排版，`src/style.css` 控制卡片外框和主题颜色。
- `index.html`：搜索和分享预览信息。换域名、站名或联系方式时同步修改。

右上角的叶子开关控制省电模式。按反引号键或点卡片右下角的终端图标可以打开旧版终端。

## 本地与部署

使用 Node.js 22 或 24，首次运行 `npm ci`，然后运行 `npm run dev`。`npm run build` 会先检查类型，再生成 `dist/`。可用 `npm run preview` 预览构建产物。

EdgeOne Pages 选 `home_v5` 分支，根目录为仓库根目录，构建命令 `npm run build`，输出目录 `dist`。名片本身不需要后端或数据库。

## 可选服务

本地用 `.env.local`，部署时在 EdgeOne 设置同名环境变量。改完重启开发服务或重新构建。

| 变量 | 填什么 |
| --- | --- |
| `VITE_WALINE_URL` | Waline 服务的公开地址。未填时展示邮件入口。所有留言固定使用 `/guestbook` 标识。 |
| `VITE_UMAMI_SCRIPT` | Umami 统计代码中 `src` 的完整地址。 |
| `VITE_UMAMI_ID` | 统计代码中 `data-website-id` 的值。两个 Umami 变量都填才会加载脚本。 |

`VITE_` 变量会出现在浏览器中，不要放密码、管理令牌或数据库连接串。
