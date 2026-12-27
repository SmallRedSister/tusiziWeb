---
title: 世说英语第三方服务和开源清单（iOS 版）
updated: 2026-12-27
---

世说英语 iOS 版没有接入广告、统计、推送、登录或支付 SDK，也没有任何会收集个人信息的第三方 SDK。本应用如何处理您的信息，见[隐私政策]({{privacy}})。

## 联网的第三方服务

以下服务通过网络接口调用，不接入对方的 SDK，只在您同意联网之后使用。

| 服务 | 主体 | 什么时候用 | 发送的内容 |
|---|---|---|---|
| 有道词典 | 网易有道信息技术（北京）有限公司 | 查词、听单词；打开学习首页、课程、纠音练习和词根课时，提前下载要用到的单词录音 | 单词、IP 地址 |
| 百度翻译 | 北京百度网讯科技有限公司 | 点“翻译”，或把短句填入翻译框 | 要翻译的文字、IP 地址 |
| 微软 Azure 语音服务 | 微软公司（Microsoft Corporation） | 听课文、例句、短句、每日一句 | 英文句子、IP 地址；服务器在日本 |
| 金山词霸每日一句 | 金山词霸运营方 | 打开词典页，每天一次 | IP 地址 |

## 打包在应用里的开源组件

只在手机本地运行，不联网，不收集个人信息。

| 名称 | 提供方与许可 | 用途 | 链接 |
|---|---|---|---|
| Kotlin 标准库 | JetBrains，Apache 2.0 | 拼读规则和学习进度的计算 | https://kotlinlang.org |
| kotlinx.serialization | JetBrains，Apache 2.0 | 读取内容文件和备份 | https://github.com/Kotlin/kotlinx.serialization |

## 开源内容

| 名称 | 版权与许可 | 用在哪里 | 链接 |
|---|---|---|---|
| Phonics App | cocojojo5213，MIT | 自然拼读规则 | https://github.com/cocojojo5213/phonics-app |
| Phonics Guide | samuelhu，MIT | 拼读入门 | https://github.com/samuelhu/phonics-guide-website |
| word-root-workshop | Copyright (c) 2024 乔帮主 (Joe)，MIT | 词根词缀 | https://github.com/joeseesun/word-root-workshop |
| Fun English Paradise | toobey521，MIT | 场景短句 | https://github.com/toobey521/fun-english-paradise |

其他内容的来源，见应用内“我的 → 设置 → 内容来源”。

## 许可全文

Apache 2.0 全文见 https://www.apache.org/licenses/LICENSE-2.0 。MIT 许可全文如下，适用于上面标明 MIT 的各项，版权归各自的作者所有：

> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
