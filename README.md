# tusizi.net 官网

贵州菟丝子科技有限公司官网。用 [Astro](https://astro.build) 生成静态页面，支持简体中文、繁體中文、English。

## 本地预览

```bash
npm install
npm run dev        # http://localhost:4321 ，改文件自动刷新
npm run build      # 生成到 dist/
npm run preview    # 预览 dist/
```

需要 Node.js 22.23 或更高版本。

## 改内容

| 要改什么 | 改哪里 |
|---|---|
| 应用列表、应用介绍、商店链接、隐私政策链接 | `src/data/apps.ts` |
| 公司介绍、联系邮箱 | `src/data/site.ts` |
| 导航、按钮、标题等界面文字 | `src/i18n.ts` 里的 `ui` |
| 样式 | `src/styles/global.css` |
| 应用图标 | `public/img/apps/` |

每段文字都要写三种语言（`zh-hans`、`zh-hant`、`en`），漏了一种构建会报类型错误。

新增一个应用：在 `src/data/apps.ts` 的 `apps` 里加一项，图标放进 `public/img/apps/`。三种语言的应用页会自动生成。

## 网址

- `/` 按用户上次选的语言或浏览器语言，跳到 `/zh-hans/`、`/zh-hant/` 或 `/en/`
- `/<语言>/apps/<应用>/` 应用页，`/<语言>/about/` 关于我们
- `/sakura/` 樱花日语分享下载页，原样放在 `public/sakura/`，不套站点模板
- `/app-ads.txt` AdMob 验证文件，**不要删**
- `public/CNAME` 自定义域名，**不要删**
- 旧 Hexo 文章网址（如 `/2021/06/23/星地图/`）会跳到对应的新应用页，映射在 `src/pages/[...old].astro`

## 自动部署

推送到 `master` 后，GitHub Actions（`.github/workflows/deploy.yml`）会构建并把 `dist/` 推到
`HaveMoney/HaveMoney.github.io` 的 `master` 分支，tusizi.net 就是那个仓库的 GitHub Pages。

第一次使用前配一个部署密钥（只做一次）：

1. 本机生成一对密钥：`ssh-keygen -t ed25519 -C "tusiziWeb deploy" -f tusizi_deploy -N ""`
2. 公钥 `tusizi_deploy.pub`：打开 HaveMoney/HaveMoney.github.io → Settings → Deploy keys → Add deploy key，勾选 **Allow write access**
3. 私钥 `tusizi_deploy`：打开 SmallRedSister/tusiziWeb → Settings → Secrets and variables → Actions → New repository secret，名字填 `ACTIONS_DEPLOY_KEY`
4. 删掉本机这两个密钥文件

之后在 Actions 页面可以看到每次部署的结果，也可以手动点 “Run workflow” 重新部署。
