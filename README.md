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
| 隐私政策、第三方 SDK 清单、用户协议 | `src/content/legal/<应用>/<语言>/privacy.md`、`sdk.md`、`terms.md`，见下面「法律文档」 |

每段文字都要写三种语言（`zh-hans`、`zh-hant`、`en`），漏了一种构建会报类型错误。

新增一个应用：在 `src/data/apps.ts` 的 `apps` 里加一项，图标放进 `public/img/apps/`。三种语言的应用页会自动生成。

## 网址

- `/` 按用户上次选的语言或浏览器语言，跳到 `/zh-hans/`、`/zh-hant/` 或 `/en/`
- `/<语言>/apps/<应用>/` 应用页，`/<语言>/about/` 关于我们
- `/sakura/` 樱花日语分享下载页，原样放在 `public/sakura/`，不套站点模板
- `/imagicanvas/<en|zh>/` 画想家的隐私政策、用户协议和技术支持页，原样放在 `public/imagicanvas/`，不套站点模板。两家应用商店后台填的就是这些网址，**不要删**。源文件在 PaintingBoard 仓库的 `docs/site/imagicanvas/`，改完复制过来
- `/app-ads.txt` AdMob 验证文件，**不要删**
- `public/CNAME` 自定义域名，**不要删**
- 旧 Hexo 文章网址（如 `/2021/06/23/星地图/`）会跳到对应的新应用页，映射在 `src/pages/[...old].astro`

## 法律文档（隐私政策、SDK 清单）

`src/content/legal/<应用>/<语言>/` 下的 Markdown 是**唯一的源文件**，官网页面和 App 内置文件都从它生成，不要在 App 里另写一份。

- 同一份文件里用 `<!-- china --> … <!-- /china -->`、`<!-- play --> … <!-- /play -->` 区分国内商店版和 Google Play 版，可以在一行中间用
- iOS 版（App Store）和 Android 版差别大，单独写在 `privacy.ios.md`、`sdk.ios.md`，三种语言都要有。只写了 `*.ios.md` 的应用（世说英语）只生成 iOS 版
- 用户协议 `terms.md`、`terms.ios.md` 可以没有；写了就三种语言都要有
- `{{email}}`、`{{site}}` 是联系邮箱和官网；`{{privacy}}`、`{{sdk}}`、`{{terms}}` 指向同一版本的另一份文档
- 改内容时同时改 `updated:` 日期，三种语言都要改
- 少了某种语言或某份文档，构建会直接失败

生成的网址：

| | Google Play 和海外版 | 中国大陆应用商店版 | iOS 版 |
|---|---|---|---|
| 官网页面 | `/<语言>/apps/<应用>/privacy/` | `/<语言>/apps/<应用>/privacy/china/` | `/<语言>/apps/<应用>/privacy/ios/` |
| App 内置版 | `/embed/<应用>/play/<语言>/privacy.html` | `/embed/<应用>/china/<语言>/privacy.html` | `/embed/<应用>/ios/<语言>/privacy.html` |

SDK 清单把 `privacy` 换成 `sdk`，用户协议换成 `terms`。

改完的流程：

1. 推送到 master，等自动部署完成
2. 在 StarMap 里运行 `./gradlew syncLegal`，把 App 内置版下载到 `app/src/<渠道>/assets/legal/<语言>/`，iOS 版放在 `iosApp/Config/legal/<语言>/`（只同步 iOS 加 `-PlegalChannels=ios`）
   世说英语的代号是 `english`，在 WorldEnglish 里运行 `python3 iosApp/scripts/sync_legal.py`，放在 `iosApp/Config/legal/`
3. 用 `git diff` 看改了什么，随下一个版本提交

## 自动部署

推送到 `master` 后，GitHub Actions（`.github/workflows/deploy.yml`）会构建并把 `dist/` 推到
`HaveMoney/HaveMoney.github.io` 的 `master` 分支，tusizi.net 就是那个仓库的 GitHub Pages。

第一次使用前配一个部署密钥（只做一次）：

1. 本机生成一对密钥：`ssh-keygen -t ed25519 -C "tusiziWeb deploy" -f tusizi_deploy -N ""`
2. 公钥 `tusizi_deploy.pub`：打开 HaveMoney/HaveMoney.github.io → Settings → Deploy keys → Add deploy key，勾选 **Allow write access**
3. 私钥 `tusizi_deploy`：打开 SmallRedSister/tusiziWeb → Settings → Secrets and variables → Actions → New repository secret，名字填 `ACTIONS_DEPLOY_KEY`
4. 删掉本机这两个密钥文件

之后在 Actions 页面可以看到每次部署的结果，也可以手动点 “Run workflow” 重新部署。
