---
title: Star Map Third-Party Components (iOS)
updated: 2026-12-26
---

The iOS version of Star Map contains no advertising, analytics, push, sign-in or payment SDK, and no third-party SDK that collects personal information. For how the app handles your information, see the [privacy policy]({{privacy}}).

## Open-source components built into the app

These run only on your phone. They do not go online or collect personal information.

| Name | Provider and license | Used for | Link |
|---|---|---|---|
| Kotlin standard library | JetBrains, Apache 2.0 | Astronomy calculations and data parsing | https://kotlinlang.org |
| kotlinx.serialization | JetBrains, Apache 2.0 | Reading JSON data | https://github.com/Kotlin/kotlinx.serialization |
| Chakra Petch font | Cadson Demak, SIL OFL 1.1 | Numbers and codes | https://github.com/cadsondemak/Chakra-Petch |
| Phosphor Icons | Phosphor Icons, MIT | Interface icons | https://phosphoricons.com |

## Web components loaded when needed

These load only when you open the related page and are not part of the installed app. Their servers see ordinary network details such as your IP address. Visit statistics, activity logging and cookies are blocked.

| Name | Provider | Used for | Link |
|---|---|---|---|
| Aladin Lite | Strasbourg astronomical Data Center (CDS) | Survey images of targets | https://aladin.cds.unistra.fr |
| jQuery | OpenJS Foundation, MIT | Web component needed by Aladin Lite | https://jquery.com |
| Tencent "Earth" web page | Tencent | The Earth on the home screen | https://wa.qq.com |

## Open data

| Name | Copyright and license | Used for |
|---|---|---|
| D3-Celestial star data | Copyright (c) 2015 Olaf Frohn, BSD 3-Clause | Star positions, brightness, colors, constellation lines and Chinese names in the sky view, used offline. Based on XHIP (Anderson & Francis, 2012, VizieR V/137D) |

More data and image sources are listed in the app under "About Star Map → Data and image sources".
