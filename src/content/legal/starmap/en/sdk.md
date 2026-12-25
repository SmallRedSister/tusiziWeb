---
title: Star Map Third-Party SDK List
updated: 2026-12-26
---

Star Map uses the third-party software development kits (SDKs) below to provide its features and keep the app stable. A third-party SDK may change how it handles data after an update or policy change; its own documentation is authoritative. For how the app handles your information, see the [privacy policy]({{privacy}}).

## SDKs that handle personal information

<!-- china -->
### Pangle (CSJ) ad SDK

- **Provider**: Beijing Juliang Engine Network Technology Co., Ltd.
- **Packages**: com.bytedance.sdk.openadsdk, with components com.bykv, com.byazt, com.yerli and com.tencent.turingfd
- **Purpose**: ad delivery and anti-fraud. Starts only after you accept the privacy policy.
- **Information**: OAID, Android ID, IP address, OS version and network type; after you accept, it may read the sensor list for anti-fraud only. The Android ID is read once by the app in the foreground and passed to the SDK; the SDK does not read it itself and nothing is read in the background. IMEI, IMSI, MAC, the installed-app list and location are not read.
- **Website**: https://www.csjplatform.com/
- **Privacy policy**: https://www.csjplatform.com/privacy/partner
<!-- /china -->

<!-- play -->
### Google Mobile Ads SDK (AdMob)

- **Provider**: Google LLC
- **Package**: com.google.android.gms.ads
- **Purpose**: ad delivery, ad measurement and fraud prevention. Starts only after you accept the privacy policy.
- **Information**: advertising ID, App Set ID, IP address, device model, OS version, network type, ad impressions and clicks, and crash and performance logs.
- **Privacy policy**: https://policies.google.com/privacy

### Google User Messaging Platform (UMP)

- **Provider**: Google LLC
- **Package**: com.google.android.ump
- **Purpose**: shows the ad consent form in the European Economic Area, the UK, Switzerland and similar regions, and stores your choice.
- **Information**: your consent choice, IP address (to determine your region) and device identifiers.
- **Privacy policy**: https://policies.google.com/privacy
<!-- /play -->

## Open-source components that collect no personal information

These components run only on your phone and do not collect personal information on their own.

| Name | Provider | Purpose | Link |
|---|---|---|---|
| Android Jetpack (AndroidX) | Google | UI, lifecycle, navigation and background work (WorkManager, for scheduled picture downloads) | https://developer.android.com/jetpack |
| Material Components | Google | UI components | https://github.com/material-components/material-components-android |
| Kotlin, kotlinx.coroutines, kotlinx.serialization | JetBrains | Language and coroutines | https://kotlinlang.org |
| Hilt (Dagger) | Google | Dependency injection | https://github.com/google/dagger |
| OkHttp, Okio, Retrofit, Moshi | Square | Networking and data parsing | https://square.github.io |
| Gson | Google | Data parsing | https://github.com/google/gson |
| jsoup | Jonathan Hedley | Web content parsing | https://jsoup.org |
| Glide | Bump Technologies | Image loading | https://github.com/bumptech/glide |
| Lottie | Airbnb | Animation | https://github.com/airbnb/lottie-android |
| PhotoView, Zoomage, subsampling-scale-image-view | Chris Banes, Jeffrey Sibbold, Dave Morrissey | Image zoom and large-image viewing | https://github.com/davemorrissey/subsampling-scale-image-view |
| OkDownload | Liulishuo | Picture downloads | https://github.com/lingochamp/okdownload |
| BaseRecyclerViewAdapterHelper | CymChad | Lists | https://github.com/CymChad/BaseRecyclerViewAdapterHelper |
| CircleImageView | Henning Dodenhof | Round images | https://github.com/hdodenhof/CircleImageView |
| StarSky | jianwuch | Starry background animation | https://github.com/jianwuch/StarSky |
| predict4java | David A. B. Johnson | Calculates space station position and passes on your phone (MIT license). Orbital elements are fetched from Celestrak when you open the space station page | https://github.com/g4dpz/predict4java |

## Open data

| Name | Copyright and license | Purpose |
|---|---|---|
| D3-Celestial star catalog | Copyright (c) 2015 Olaf Frohn, BSD 3-Clause | Star positions, brightness, colors, constellation lines and Chinese names in the sky view, used offline. Derived from XHIP (Anderson & Francis, 2012, VizieR V/137D) |

For more data and image sources, see "About Star Map → Data and image sources" in the app.
