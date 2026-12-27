---
title: 世說英語第三方服務和開源清單（iOS 版）
updated: 2026-12-27
---

世說英語 iOS 版沒有接入廣告、統計、推播、登入或支付 SDK，也沒有任何會收集個人資訊的第三方 SDK。本應用如何處理您的資訊，見[隱私政策]({{privacy}})。

## 連網的第三方服務

以下服務透過網路介面呼叫，不接入對方的 SDK，只在您同意連網之後使用。

| 服務 | 主體 | 什麼時候用 | 傳送的內容 |
|---|---|---|---|
| 有道詞典 | 網易有道信息技術（北京）有限公司 | 查詞、聽單詞；打開學習首頁、課程、糾音練習和詞根課時，提前下載要用到的單詞錄音 | 單詞、IP 位址 |
| 百度翻譯 | 北京百度網訊科技有限公司 | 點「翻譯」，或把短句填入翻譯框 | 要翻譯的文字、IP 位址 |
| 微軟 Azure 語音服務 | 微軟公司（Microsoft Corporation） | 聽課文、例句、短句、每日一句 | 英文句子、IP 位址；伺服器在日本 |
| 金山詞霸每日一句 | 金山詞霸營運方 | 打開詞典頁，每天一次 | IP 位址 |

## 打包在應用裡的開源元件

只在手機本地執行，不連網，不收集個人資訊。

| 名稱 | 提供方與授權 | 用途 | 連結 |
|---|---|---|---|
| Kotlin 標準庫 | JetBrains，Apache 2.0 | 拼讀規則和學習進度的計算 | https://kotlinlang.org |
| kotlinx.serialization | JetBrains，Apache 2.0 | 讀取內容檔案和備份 | https://github.com/Kotlin/kotlinx.serialization |

## 開源內容

| 名稱 | 版權與授權 | 用在哪裡 | 連結 |
|---|---|---|---|
| Phonics App | cocojojo5213，MIT | 自然拼讀規則 | https://github.com/cocojojo5213/phonics-app |
| Phonics Guide | samuelhu，MIT | 拼讀入門 | https://github.com/samuelhu/phonics-guide-website |
| word-root-workshop | Copyright (c) 2024 乔帮主 (Joe)，MIT | 詞根詞綴 | https://github.com/joeseesun/word-root-workshop |
| Fun English Paradise | toobey521，MIT | 場景短句 | https://github.com/toobey521/fun-english-paradise |

其他內容的來源，見應用內「我的 → 設定 → 內容來源」。

## 授權全文

Apache 2.0 全文見 https://www.apache.org/licenses/LICENSE-2.0 。MIT 授權全文如下，適用於上面標明 MIT 的各項，版權歸各自的作者所有：

> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
