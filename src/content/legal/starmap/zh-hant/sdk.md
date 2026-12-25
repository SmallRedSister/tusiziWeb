---
title: 星地圖第三方 SDK 清單
updated: 2026-12-26
---

為了實現功能和確保應用穩定執行，星地圖接入了以下第三方軟體開發套件（SDK）。第三方 SDK 可能因版本升級、政策調整等原因改變其資料處理方式，請以其官方說明為準。本應用如何處理您的資訊，見[隱私政策]({{privacy}})。

## 會處理個人資訊的 SDK

<!-- china -->
### 穿山甲廣告 SDK

- **提供方**：北京巨量引擎網絡技術有限公司
- **套件名稱**：com.bytedance.sdk.openadsdk，以及組成部分 com.bykv、com.byazt、com.yerli、com.tencent.turingfd
- **用途**：廣告投放和反作弊。僅在您同意隱私政策之後初始化。
- **處理的資訊**：OAID、Android ID、IP 位址、系統版本、網路類型；同意後可能讀取感測器清單，僅用於反作弊。Android ID 由本應用在前景讀取一次後提供，SDK 不自行讀取，背景和靜默狀態下不讀取。不讀取 IMEI、IMSI、MAC、已安裝應用清單和位置。
- **官網**：https://www.csjplatform.com/
- **隱私政策**：https://www.csjplatform.com/privacy/partner
<!-- /china -->

<!-- play -->
### Google 行動廣告 SDK（AdMob）

- **提供方**：Google LLC
- **套件名稱**：com.google.android.gms.ads
- **用途**：廣告投放、廣告成效評估和防範詐欺。僅在您同意隱私政策之後初始化。
- **處理的資訊**：廣告 ID、App Set ID、IP 位址、裝置型號、系統版本、網路類型、廣告曝光與點擊紀錄、當機和效能記錄。
- **隱私政策**：https://policies.google.com/privacy

### Google User Messaging Platform（UMP）

- **提供方**：Google LLC
- **套件名稱**：com.google.android.ump
- **用途**：在歐洲經濟區、英國、瑞士等地區顯示廣告同意表單，並保存您的選擇。
- **處理的資訊**：同意選擇、IP 位址（用於判斷所在地區）、裝置識別碼。
- **隱私政策**：https://policies.google.com/privacy
<!-- /play -->

## 不收集個人資訊的開源元件

以下元件只在手機本機執行，不單獨收集個人資訊。

| 名稱 | 提供方 | 用途 | 連結 |
|---|---|---|---|
| Android Jetpack（AndroidX） | Google | 介面、生命週期、導覽、背景任務（WorkManager，用於天文圖定時下載）等基礎元件 | https://developer.android.com/jetpack |
| Material Components | Google | 介面元件 | https://github.com/material-components/material-components-android |
| Kotlin、kotlinx.coroutines、kotlinx.serialization | JetBrains | 程式語言、協程與資料解析 | https://kotlinlang.org |
| Hilt（Dagger） | Google | 依賴注入 | https://github.com/google/dagger |
| OkHttp、Okio、Retrofit、Moshi | Square | 網路請求與資料解析 | https://square.github.io |
| Gson | Google | 資料解析 | https://github.com/google/gson |
| jsoup | Jonathan Hedley | 網頁內容解析 | https://jsoup.org |
| Glide | Bump Technologies | 圖片載入 | https://github.com/bumptech/glide |
| Lottie | Airbnb | 動畫 | https://github.com/airbnb/lottie-android |
| PhotoView、Zoomage、subsampling-scale-image-view | Chris Banes、Jeffrey Sibbold、Dave Morrissey | 圖片縮放與大圖檢視 | https://github.com/davemorrissey/subsampling-scale-image-view |
| OkDownload | 流利說 | 天文圖片下載 | https://github.com/lingochamp/okdownload |
| BaseRecyclerViewAdapterHelper | CymChad | 清單 | https://github.com/CymChad/BaseRecyclerViewAdapterHelper |
| CircleImageView | Henning Dodenhof | 圓形圖片 | https://github.com/hdodenhof/CircleImageView |
| StarSky | jianwuch | 星空流星背景動畫 | https://github.com/jianwuch/StarSky |
| predict4java | David A. B. Johnson | 在手機上計算太空站位置和過境（MIT 授權）。軌道根數在開啟太空站頁時從 Celestrak 取得 | https://github.com/g4dpz/predict4java |

## 開源資料

| 名稱 | 版權與授權 | 用途 |
|---|---|---|
| D3-Celestial 星表 | Copyright (c) 2015 Olaf Frohn，BSD 3-Clause | 星空頁的恆星位置、亮度、顏色、星座連線與中文名稱，離線使用。資料源自 XHIP（Anderson & Francis, 2012, VizieR V/137D） |

更多資料和圖片來源，見應用內「關於星地圖 → 資料與圖片來源」。
