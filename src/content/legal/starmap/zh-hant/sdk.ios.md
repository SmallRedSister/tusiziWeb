---
title: 星地圖第三方元件清單（iOS 版）
updated: 2026-12-26
---

星地圖 iOS 版沒有接入廣告、統計、推播、登入或支付 SDK，也沒有任何會蒐集個人資訊的第三方 SDK。本應用如何處理您的資訊，見[隱私政策]({{privacy}})。

## 打包在應用裡的開源元件

以下元件只在手機本機執行，不連網，不蒐集個人資訊。

| 名稱 | 提供方與授權 | 用途 | 連結 |
|---|---|---|---|
| Kotlin 標準函式庫 | JetBrains，Apache 2.0 | 天文計算和資料解析 | https://kotlinlang.org |
| kotlinx.serialization | JetBrains，Apache 2.0 | 解析 JSON 資料 | https://github.com/Kotlin/kotlinx.serialization |
| Chakra Petch 字型 | Cadson Demak，SIL OFL 1.1 | 數字和英文代號 | https://github.com/cadsondemak/Chakra-Petch |
| Phosphor Icons | Phosphor Icons，MIT | 功能圖示 | https://phosphoricons.com |

## 使用時從網站載入的網頁元件

只在打開對應頁面時載入，不在安裝檔裡。對方會看到您的 IP 位址等常規網路資訊，造訪統計、行為記錄和 Cookie 已被攔截。

| 名稱 | 提供方 | 用途 | 連結 |
|---|---|---|---|
| Aladin Lite | 史特拉斯堡天文資料中心（CDS） | 目標詳情的巡天實拍圖 | https://aladin.cds.unistra.fr |
| jQuery | OpenJS Foundation，MIT | Aladin Lite 依賴的網頁元件 | https://jquery.com |
| 騰訊「地球」網頁 | 騰訊 | 首頁的地球 | https://wa.qq.com |

## 開源資料

| 名稱 | 版權與授權 | 用途 |
|---|---|---|
| D3-Celestial 星表 | Copyright (c) 2015 Olaf Frohn，BSD 3-Clause | 星空頁的恆星位置、亮度、顏色、星座連線與中文名稱，離線使用。資料源自 XHIP（Anderson & Francis, 2012, VizieR V/137D） |

更多資料和圖片來源，見應用內「關於星地圖 → 資料與圖片來源」。
