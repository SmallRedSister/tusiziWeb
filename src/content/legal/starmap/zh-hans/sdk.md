---
title: 星地图第三方 SDK 清单
updated: 2026-12-26
---

为了实现功能和保证应用稳定运行，星地图接入了以下第三方软件开发包（SDK）。第三方 SDK 可能因版本升级、策略调整等原因改变其数据处理方式，请以其官方说明为准。本应用如何处理您的信息，见[隐私政策]({{privacy}})。

## 会处理个人信息的 SDK

<!-- china -->
### 穿山甲广告 SDK

- **提供方**：北京巨量引擎网络技术有限公司
- **包名**：com.bytedance.sdk.openadsdk，以及组成部分 com.bykv、com.byazt、com.yerli、com.tencent.turingfd
- **用途**：广告投放和反作弊。仅在您同意隐私政策之后初始化。
- **处理的信息**：OAID、Android ID、IP 地址、系统版本、网络类型；同意后可能读取传感器列表，仅用于反作弊。Android ID 由本应用在前台读取一次后提供，SDK 不自行读取，后台和静默状态下不读取。不读取 IMEI、IMSI、MAC、软件安装列表和位置。
- **官网**：https://www.csjplatform.com/
- **隐私政策**：https://www.csjplatform.com/privacy/partner
<!-- /china -->

<!-- play -->
### Google 移动广告 SDK（AdMob）

- **提供方**：Google LLC
- **包名**：com.google.android.gms.ads
- **用途**：广告投放、广告效果衡量和反欺诈。仅在您同意隐私政策之后初始化。
- **处理的信息**：广告 ID、App Set ID、IP 地址、设备型号、系统版本、网络类型、广告展示与点击记录、崩溃和性能日志。
- **隐私政策**：https://policies.google.com/privacy

### Google User Messaging Platform（UMP）

- **提供方**：Google LLC
- **包名**：com.google.android.ump
- **用途**：在欧洲经济区、英国、瑞士等地区展示广告同意表单，并保存您的选择。
- **处理的信息**：同意选择、IP 地址（用于判断所在地区）、设备标识。
- **隐私政策**：https://policies.google.com/privacy
<!-- /play -->

## 不收集个人信息的开源组件

以下组件只在手机本地运行，不单独收集个人信息。

| 名称 | 提供方 | 用途 | 链接 |
|---|---|---|---|
| Android Jetpack（AndroidX） | Google | 界面、生命周期、导航、后台任务（WorkManager，用于天文图定时下载）等基础组件 | https://developer.android.com/jetpack |
| Material Components | Google | 界面组件 | https://github.com/material-components/material-components-android |
| Kotlin、kotlinx.coroutines、kotlinx.serialization | JetBrains | 编程语言、协程与数据解析 | https://kotlinlang.org |
| Hilt（Dagger） | Google | 依赖注入 | https://github.com/google/dagger |
| OkHttp、Okio、Retrofit、Moshi | Square | 网络请求与数据解析 | https://square.github.io |
| Gson | Google | 数据解析 | https://github.com/google/gson |
| jsoup | Jonathan Hedley | 网页内容解析 | https://jsoup.org |
| Glide | Bump Technologies | 图片加载 | https://github.com/bumptech/glide |
| Lottie | Airbnb | 动画 | https://github.com/airbnb/lottie-android |
| PhotoView、Zoomage、subsampling-scale-image-view | Chris Banes、Jeffrey Sibbold、Dave Morrissey | 图片缩放与大图查看 | https://github.com/davemorrissey/subsampling-scale-image-view |
| OkDownload | 流利说 | 天文图片下载 | https://github.com/lingochamp/okdownload |
| BaseRecyclerViewAdapterHelper | CymChad | 列表 | https://github.com/CymChad/BaseRecyclerViewAdapterHelper |
| CircleImageView | Henning Dodenhof | 圆形图片 | https://github.com/hdodenhof/CircleImageView |
| StarSky | jianwuch | 星空流星背景动画 | https://github.com/jianwuch/StarSky |
| predict4java | David A. B. Johnson | 在手机上计算空间站位置和过境（MIT 许可）。轨道根数打开空间站页时从 Celestrak 获取 | https://github.com/g4dpz/predict4java |

## 开源数据

| 名称 | 版权与许可 | 用途 |
|---|---|---|
| D3-Celestial 星表 | Copyright (c) 2015 Olaf Frohn，BSD 3-Clause | 星空页的恒星位置、亮度、颜色、星座连线与中文名称，离线使用。数据源自 XHIP（Anderson & Francis, 2012, VizieR V/137D） |

更多数据和图片来源，见应用内“关于星地图 → 数据与图片来源”。
