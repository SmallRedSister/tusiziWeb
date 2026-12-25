---
title: 星地图第三方组件清单（iOS 版）
updated: 2026-12-26
---

星地图 iOS 版没有接入广告、统计、推送、登录或支付 SDK，也没有任何会收集个人信息的第三方 SDK。本应用如何处理您的信息，见[隐私政策]({{privacy}})。

## 打包在应用里的开源组件

以下组件只在手机本地运行，不联网，不收集个人信息。

| 名称 | 提供方与许可 | 用途 | 链接 |
|---|---|---|---|
| Kotlin 标准库 | JetBrains，Apache 2.0 | 天文计算和数据解析 | https://kotlinlang.org |
| kotlinx.serialization | JetBrains，Apache 2.0 | 解析 JSON 数据 | https://github.com/Kotlin/kotlinx.serialization |
| Chakra Petch 字体 | Cadson Demak，SIL OFL 1.1 | 数字和英文代号 | https://github.com/cadsondemak/Chakra-Petch |
| Phosphor Icons | Phosphor Icons，MIT | 功能图标 | https://phosphoricons.com |

## 使用时从网站加载的网页组件

只在打开对应页面时加载，不在安装包里。对方会看到您的 IP 地址等常规网络信息，访问统计、行为记录和 Cookie 已被拦截。

| 名称 | 提供方 | 用途 | 链接 |
|---|---|---|---|
| Aladin Lite | 斯特拉斯堡天文数据中心（CDS） | 目标详情的巡天实拍图 | https://aladin.cds.unistra.fr |
| jQuery | OpenJS Foundation，MIT | Aladin Lite 依赖的网页组件 | https://jquery.com |
| 腾讯“地球”网页 | 腾讯 | 首页的地球 | https://wa.qq.com |

## 开源数据

| 名称 | 版权与许可 | 用途 |
|---|---|---|
| D3-Celestial 星表 | Copyright (c) 2015 Olaf Frohn，BSD 3-Clause | 星空页的恒星位置、亮度、颜色、星座连线与中文名称，离线使用。数据源自 XHIP（Anderson & Francis, 2012, VizieR V/137D） |

更多数据和图片来源，见应用内“关于星地图 → 数据与图片来源”。
