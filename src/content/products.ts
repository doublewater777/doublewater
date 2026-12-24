export type ProductLink = {
  label: string;
  url: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  highlights?: string[];
  /** 没有公开地址的产品（比如内部工具）不填 */
  url?: string;
  /** 附加链接（如官网、App Store 矩阵页等） */
  links?: ProductLink[];
  platform?: string;
  year: string;
  status: "live" | "building" | "archived";
};

export const products: Product[] = [
  {
    slug: "spitnova",
    name: "Spitnova",
    tagline: "上传一张照片，生成你自己的说唱表演视频。",
    description:
      "面向海外社媒创作者的 AI 说唱视频工具。选一个正在流行的说唱场景，上传照片，就能生成单人或双人的表演视频，不用写提示词。",
    highlights: [
      "接入 ByteDance Seedance 2.0 / 2.5 模型，异步生成，失败自动退还积分",
      "支持英、中、意、西、葡、法、德 7 种语言",
      "Stripe 订阅加积分包两种付费方式"
    ],
    url: "https://spitnova.com",
    platform: "Web",
    year: "2026",
    status: "live"
  },
  {
    slug: "vidlantern",
    name: "Vidlantern",
    tagline: "给照片选一个场景，让它动起来。",
    description:
      "用照片生成原创 AI 视频。奇幻、时尚、宠物、飞行汽车、双人说唱等场景任选，上传后先确认图片和价格再生成，不需要提示词。",
    url: "https://vidlantern.com",
    platform: "Web",
    year: "2026",
    status: "live"
  },
  {
    slug: "beforeshow",
    name: "开场前 BeforeShow",
    tagline: "给下一场演唱会留一个安静的倒数。",
    description:
      "为演唱会、音乐节和 Livehouse 做的倒计时 App。记下下一场，开场前收提醒、预习歌单，散场后留下评分和记忆碎片。",
    highlights: [
      "实时活动与灵动岛，锁屏就能看到倒计时和谁在台上",
      "音乐节时刻表：多个舞台同屏对照，撞档一眼看清",
      "海报、链接或截图三步记下一场现场",
      "按年订阅或一次买断解锁无限现场"
    ],
    url: "https://apps.apple.com/app/id6780078298",
    links: [{ label: "官网", url: "https://beforeshow.doublewaterapps.com" }],
    platform: "iOS",
    year: "2026",
    status: "live"
  },
  {
    slug: "launchkit",
    name: "LaunchKit",
    tagline: "我自己的出海建站底座，一条命令开一个新站。",
    description:
      "Spitnova、Vidlantern、TurnImageIntoVideo 都跑在这套底座上。基于 Cloudflare Workers、D1、R2 和 Stripe，登录、支付、积分、AI 生成、后台和 SEO 都是现成的，新站只需要写配置和页面。",
    highlights: [
      "新站基建自动配置：DNS、数据库、存储、人机验证、发信、收信、GSC / GA4",
      "AI 生成引擎：积分预扣、失败退还、供应商回调加定时兜底",
      "每日备份、每周恢复演练、5 分钟可用性巡检、飞书告警和日报",
      "每个页面的关键词、搜索意图和外链都有记录，不完整就不允许发布"
    ],
    platform: "内部工具",
    year: "2026",
    status: "live"
  },
  {
    slug: "turnimageintovideo",
    name: "TurnImageIntoVideo",
    tagline: "把图片变成视频，无水印下载 MP4。",
    description:
      "上传 JPG、PNG 或 WEBP 图片，用 AI 生成视频并下载 MP4。按积分付费，没有水印。",
    url: "https://turnimageintovideo.com",
    platform: "Web",
    year: "2026",
    status: "live"
  },
  {
    slug: "pagepilot",
    name: "PagePilot",
    tagline: "用 Apple Watch 翻页的电子书阅读器。",
    description:
      "适用于 iPhone、iPad 和 Mac 的本地优先阅读器。转动表冠、轻点手表或纯黑 OLED 盲按即可翻页；也可用 iPhone 遥控 iPad / Mac。支持 EPUB / PDF / TXT / Markdown，文件、Wi-Fi、WebDAV 与系统分享导入。",
    highlights: [
      "Apple Watch / 音量键 / 蓝牙翻页器 / iPhone 遥控 iPad·Mac",
      "手绘书房界面：书桌、木书架、阅读日历与书摘卡片",
      "免费核心阅读；Pro 解锁无限书架与笔记、iCloud 同步"
    ],
    url: "https://apps.apple.com/app/pagepilot/id6760964443",
    links: [
      { label: "官网", url: "https://pagepilot.doublewaterapps.com/" },
      { label: "GitHub", url: "https://github.com/doublewater777/PagePilot" }
    ],
    platform: "iOS · iPadOS · macOS · watchOS",
    year: "2026",
    status: "live"
  },
  {
    slug: "pocket-mole-watch",
    name: "Pocket Mole: Watch Game",
    tagline: "手表上的打地鼠小游戏，通勤路上也能玩一局。",
    description:
      "一款为 Apple Watch 设计的极简打地鼠游戏。专注单手操作、短时长的沉浸体验，利用 Digital Crown 和 Haptic 反馈，让 30 秒也能成为一次放松。",
    url: "https://apps.apple.com/app/pocket-mole-watch/id6766255492",
    platform: "Apple Watch · iOS",
    year: "2026",
    status: "live"
  },
  {
    slug: "stock-average-calculators",
    name: "Stock Average Calculators",
    tagline: "一站式股票成本均价与盈亏计算工具集。",
    description:
      "面向散户与长期投资者的在线计算器合集：摊薄成本、止盈止损、复利计划、汇率换算等。不需要注册，打开就算。",
    url: "https://www.stockaveragecalculators.com/",
    platform: "Web",
    year: "2026",
    status: "live"
  },
  {
    slug: "prepvale",
    name: "PrepVale（北美考证 App 矩阵）",
    tagline: "面向美国职业资格认证考试的 iOS 刷题与备考 App 矩阵。",
    description:
      "覆盖 CompTIA Security+、FINRA Series 7 / SIE、Series 65 & 66、保险与房产等专业资格考试。以统一的题库工厂、远程配置和自适应刷题引擎，快速复制高质量备考应用。",
    highlights: [
      "已上架：Security+ SY0-801 Prep: Cipher、Series 7, SIE Exam Prep: Rally",
      "审校中：Series 65 & 66 Prep: Finn、CIRE Exam Prep: Nora、Life & Health Prep: Hazel",
      "Exam Pack 题库工厂 + Cloudflare Worker 远程配置，支持多考试快速扩展"
    ],
    url: "https://prep.doublewaterapps.com",
    links: [
      {
        label: "Security+ Cipher (App Store)",
        url: "https://apps.apple.com/app/id6842058470"
      },
      {
        label: "Series 7 Rally (App Store)",
        url: "https://apps.apple.com/app/id6841351650"
      }
    ],
    platform: "iOS",
    year: "2026",
    status: "live"
  },
  {
    slug: "friendsadvent24",
    name: "FriendsAdvent24",
    tagline: "和朋友一起填满的在线倒数日历，每天拆开一句悄悄话。",
    description:
      "免费的在线好友倒数日历：分享一个链接，朋友在 24 扇门（或 7 天新年倒计时）后藏下秘密留言，你每天打开一扇门。不用下载 App，也不用注册账号。",
    highlights: [
      "支持 24 天圣诞倒数与 7 天新年倒计时两种模式",
      "零门槛链接分享，打开网页即可参与留言与拆盒"
    ],
    url: "https://friendsadvent24.com",
    platform: "Web",
    year: "2026",
    status: "live"
  },
  {
    slug: "shiftcard",
    name: "ShiftCard: Time Card Calc",
    tagline: "100% 离线的工时与薪资核算计算器，核对每一张工资单。",
    description:
      "为小时工、轮班制与兼职从业者打造的工时与薪资计算工具。记录上下班打卡，自动核算加班费、夜班津贴、小费和实发薪资，全程离线保护隐私。",
    highlights: [
      "支持加班倍率、班次津贴、小费与多薪资周期核算",
      "100% 离线运行，数据仅保存在本地设备",
      "已提交 App Store 审核"
    ],
    url: "https://shiftcard.doublewaterapps.com",
    platform: "iOS · iPadOS",
    year: "2026",
    status: "building"
  },
  {
    slug: "purrfocus",
    name: "PurrFocus",
    tagline: "伴着猫咪呼噜声的番茄钟专注计时器。",
    description:
      "一款面向 iPhone、iPad 和 Mac 的触感撸猫与番茄钟专注 App。11 只逼真猫咪、温馨房间和柔和呼噜白噪音，陪你安静完成每一次专注，100% 离线且无隐私收集。",
    highlights: [
      "11 只不同性格与外观的猫咪，搭配治愈系呼噜声白噪音",
      "iPhone、iPad 与 Mac 跨端体验，完全离线私密"
    ],
    url: "https://purrfocus.doublewaterapps.com",
    platform: "iOS · iPadOS · macOS",
    year: "2026",
    status: "building"
  },
  {
    slug: "ship-fast",
    name: "ShipFast",
    tagline: "可审计的 iOS 独立开发选品与市场情报雷达。",
    description:
      "结合 Apple L1–L5 分类数据与官方 Apple Ads 热度数据，提供透明可核验的评分公式、交互式审计提示和 MCP Server，帮独立开发者更快发现高潜 iOS 细分赛道。",
    url: "https://github.com/doublewater777/ship-fast",
    platform: "开源工具 · MCP",
    year: "2026",
    status: "live"
  },
  {
    slug: "jike-web-cli",
    name: "Jike Web CLI",
    tagline: "即刻命令行客户端，在终端里刷动态、发帖和搜话题。",
    description:
      "面向开发者的即刻（Jike）CLI 工具，支持在终端浏览信息流、发布动态和检索话题，也方便接入各类 AI Agent 工作流。",
    url: "https://github.com/doublewater777/jike-web-cli",
    platform: "开源 CLI",
    year: "2026",
    status: "live"
  }
];
