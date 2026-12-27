// App 内置版：没有导航和页脚的独立 HTML，链接互相指向同目录的 privacy.html / sdk.html。
// StarMap 里运行 ./gradlew syncLegal 会把这些文件下载到 app/src/<渠道>/assets/legal/<语言>/，iOS 版在 iosApp/Config/legal/<语言>/。
// WorldEnglish 只有 iOS 版用，运行 python3 iosApp/scripts/sync_legal.py，放在 iosApp/Config/legal/。
import type { APIRoute } from 'astro';
import { htmlLang, langs, ui, t, type Lang } from '../../../../../i18n';
import { channelsOf, docsOf, legalApps, renderLegal, type Channel, type Doc } from '../../../../../legal';

export function getStaticPaths() {
  return legalApps.flatMap((app) =>
    channelsOf(app).flatMap((channel) => langs.flatMap((lang) => docsOf(app).map((doc) => ({ params: { app, channel, lang, doc } })))),
  );
}

const css = `
:root{color-scheme:light dark;--ink:#1b1f2e;--muted:#5d6479;--line:#dfe3ec;--link:#2f45b5;--bg:#fff}
@media (prefers-color-scheme:dark){:root{--ink:#e7e9f2;--muted:#a3a9c2;--line:#2d3350;--link:#9fb4ff;--bg:#0f1222}}
*{box-sizing:border-box}
body{margin:0;padding:16px 16px 32px;background:var(--bg);color:var(--ink);font:15px/1.75 -apple-system,"PingFang SC","Noto Sans CJK SC","Noto Sans SC",Roboto,sans-serif;word-wrap:break-word;overflow-wrap:anywhere}
:lang(zh-TW) body{font-family:-apple-system,"PingFang TC","Noto Sans CJK TC","Noto Sans TC",Roboto,sans-serif}
h1{font-size:21px;line-height:1.35;margin:0 0 4px}
h2{font-size:17px;margin:28px 0 8px}
h3{font-size:15px;margin:20px 0 6px}
p,ul{margin:0 0 12px}
ul{padding-left:1.3em}
li{margin-bottom:6px}
a{color:var(--link)}
.updated{color:var(--muted);font-size:13px;margin-bottom:16px}
.table{overflow-x:auto;margin:0 0 12px}
table{border-collapse:collapse;min-width:100%;font-size:13px;line-height:1.55}
th,td{border:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}
th{white-space:nowrap}
`;

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang as Lang;
  const doc = renderLegal(params.app!, lang, params.doc as Doc, params.channel as Channel, 'embed');
  // Cloudflare 的“邮箱混淆”会把邮箱改成要靠脚本解码的链接，App 里脚本加载不了。用 email_off 让它跳过。
  const body = doc.html.replace(/<a href="mailto:[^"]+">[^<]+<\/a>/g, (m) => `<!--email_off-->${m}<!--/email_off-->`);
  const sep = lang === 'en' ? ': ' : '：';
  const html = `<!doctype html>
<html lang="${htmlLang[lang]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="legal-version" content="${doc.updated}">
<!-- 由 tusizi.net 根据 src/content/legal 生成，不要在 App 里手改；改源文件后运行 ${params.app === 'english' ? 'python3 iosApp/scripts/sync_legal.py' : './gradlew syncLegal'} -->
<title>${doc.title}</title>
<style>${css}</style>
</head>
<body>
<h1>${doc.title}</h1>
<p class="updated">${t(ui.updated, lang)}${sep}${doc.updated}</p>
${body}
</body>
</html>
`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
};
