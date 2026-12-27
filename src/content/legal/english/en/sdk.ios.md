---
title: World English Third-Party Services and Open-Source List (iOS)
updated: 2026-12-27
---

The iOS version of World English contains no advertising, analytics, push, sign-in or payment SDK, and no third-party SDK that collects personal information. The [privacy policy]({{privacy}}) explains how your information is handled.

## Online third-party services

The app calls these services over the network without including their SDKs, and only after you agree to go online.

| Service | Company | When it is used | What is sent |
|---|---|---|---|
| Youdao Dictionary | NetEase Youdao Information Technology (Beijing) Co., Ltd. | Looking up or playing a word. Opening the Learn home screen, a lesson, sound practice or a word-root lesson downloads the word audio it needs in advance | Words, IP address |
| Baidu Translate | Beijing Baidu Netcom Science Technology Co., Ltd. | Tapping Translate, or sending a phrase to the translation box | Text to translate, IP address |
| Azure speech service | Microsoft Corporation | Playing a lesson sentence, example, phrase or the daily sentence | English sentence, IP address; servers in Japan |
| PowerWord daily sentence | The operator of Kingsoft PowerWord | Opening the dictionary tab, once a day | IP address |

## Open-source components in the app

These run only on your phone. They do not go online or collect personal information.

| Name | Provider and license | Used for | Link |
|---|---|---|---|
| Kotlin standard library | JetBrains, Apache 2.0 | Phonics rules and learning progress | https://kotlinlang.org |
| kotlinx.serialization | JetBrains, Apache 2.0 | Reading content files and backups | https://github.com/Kotlin/kotlinx.serialization |

## Open-source content

| Name | Copyright and license | Used in | Link |
|---|---|---|---|
| Phonics App | cocojojo5213, MIT | Phonics rules | https://github.com/cocojojo5213/phonics-app |
| Phonics Guide | samuelhu, MIT | Introduction to phonics | https://github.com/samuelhu/phonics-guide-website |
| word-root-workshop | Copyright (c) 2024 乔帮主 (Joe), MIT | Word roots and affixes | https://github.com/joeseesun/word-root-workshop |
| Fun English Paradise | toobey521, MIT | Everyday phrases | https://github.com/toobey521/fun-english-paradise |

Other sources are listed in the app under 我的 → 设置 → 内容来源 (Me → Settings → Content sources).

## License texts

The Apache 2.0 license is at https://www.apache.org/licenses/LICENSE-2.0 . The MIT license below applies to each item marked MIT above; copyright belongs to the respective authors:

> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
