# GCCCC · 全球跨境债权协作中心 官方网站

> Global Cross-Border Claims Cooperation Centre — bilingual (中文 / EN) static website.

一套**零构建、纯静态**的中英文双语官网。无需 Node、无需打包工具、无框架依赖——
直接用浏览器打开即可运行，也可以放到任何静态服务器 / 对象存储 / GitHub Pages 上。
这样最便于将来迁移到你自己的服务器：**把整个文件夹复制过去即可**。

---

## 一、目录结构

```
gcccc-site/
├── index.html            # 首页（含 关于/愿景/网络/服务/加入/联系 全部板块）
├── privacy.html          # 隐私政策
├── terms.html            # 使用条款
├── disclaimer.html       # 免责声明
├── robots.txt
├── sitemap.xml
├── assets/
│   ├── css/style.css     # 全部样式（设计系统：深蓝 + 金色）
│   ├── js/
│   │   ├── i18n.js       # ★ 全站中英文文案（非技术人员在此改字）
│   │   ├── data.js       # ★ 国家节点 / 服务 / 流程 数据（在此增删国家）
│   │   └── main.js       # 交互逻辑（无需改动）
│   └── img/
│       ├── favicon.svg   # 站点图标
│       └── og.svg        # 社交分享图（1200×630）
└── README.md
```

★ = 日常需要修改的文件。

---

## 二、本地预览

不需要安装任何东西，任选其一：

- **直接双击** `index.html` 用浏览器打开；或
- 起一个本地静态服务器（推荐，避免个别浏览器的本地文件限制）：

```bash
cd gcccc-site
python3 -m http.server 8080
# 浏览器打开 http://localhost:8080
```

---

## 三、如何修改内容（面向非技术人员）

| 我想改… | 打开这个文件 | 说明 |
|---|---|---|
| 任何页面上的**文字**（中/英） | `assets/js/i18n.js` | `zh:` 和 `en:` 两段，key 一一对应，成对修改 |
| **增删国家 / 地区节点** | `assets/js/data.js` → `GCCCC_NODES` | 填写中英文名与经纬度 `lat/lng`，地图位置自动计算；`hub:true` 为主节点 |
| **区域卡片**（亚洲/欧洲/北美） | `assets/js/data.js` → `GCCCC_REGIONS` | |
| **六项服务** | `assets/js/data.js` → `GCCCC_SERVICES` | |
| **五步流程** | `assets/js/data.js` → `GCCCC_STEPS` | |
| **邮箱 / 联系方式 / 二维码** | `index.html` 中 `#contact` 一节 | 目前为占位符，见下方“上线前清单” |
| **统计数字** 17+ / 80+ | `index.html` 中 `data-count="17"` 等 | |
| **颜色 / 字体 / 圆角** | `assets/css/style.css` 顶部 `:root` 变量 | |

> 原则：**同一份数据只存一处**。改国家、改文案都从上面这些文件改，不要在多个页面里逐处硬改。

---

## 四、表单如何真正收到邮件

第一版为纯静态，表单**默认只做校验并显示“提交成功”提示，不会真的发送**。
上线时，在 [Formspree](https://formspree.io)（或 Tally / Google Forms）注册一个表单端点，
然后给对应的 `<form>` 加上一个属性即可，无需改 JS：

```html
<form data-gcccc-form data-endpoint="https://formspree.io/f/你的ID">
```

`main.js` 会自动改为向该地址 POST，并根据返回显示成功 / 失败提示。

---

## 五、部署

### A. GitHub Pages（本项目已配置）
推送到 GitHub 后，在仓库 **Settings → Pages → Source** 选择 `main` 分支、根目录 `/`，
保存后几分钟即可通过 `https://<用户名>.github.io/<仓库名>/` 访问。

### B. 迁移到你自己的服务器
因为是纯静态站点，**把整个 `gcccc-site` 文件夹上传到服务器的网站根目录即可**（Nginx / Apache / 宝塔 / 对象存储都行）。
无需 Node、无需构建、无需数据库。Nginx 示例：

```nginx
server {
    listen 80;
    server_name gcccc.org www.gcccc.org;
    root /var/www/gcccc-site;
    index index.html;
    location / { try_files $uri $uri/ =404; }
}
```

### C. Cloudflare Pages / Vercel
直接连接该仓库，构建命令留空，输出目录填 `./`（或仓库根目录）。

---

## 六、正式上线前清单（业务方补充）

- [ ] 替换真实邮箱、WhatsApp、微信、LinkedIn、香港通信地址（`index.html #contact`，当前为 `待补充`）
- [ ] 用真实二维码图片替换 `#contact` 中的“二维码占位”
- [ ] 完善 `privacy.html` / `terms.html` / `disclaimer.html` 的正式法律文本
- [ ] 为表单接入 Formspree 等端点（见第四节）
- [ ] 确认所有域名从占位 `https://gcccc.org/` 换成真实域名（`canonical`、`sitemap.xml`、`robots.txt`、JSON-LD）
- [ ] 如需真实 OG 分享图，可将 `assets/img/og.svg` 导出为 1200×630 的 PNG/JPG

---

## 七、合规说明（已内置）

- 全站表述 GCCCC 为「跨境协作与资源协调平台，**不是律师事务所**」；
- 未使用「官方 / 司法执行中心 / 国际法院」等易致公权力误认的措辞；
- 「80+ 法律专业人士参与交流」不表述为正式成员数量；
- 资产调查表述为「由合资格专业人士在当地法律允许范围内开展」；
- 表单含隐私同意勾选；不展示虚构联系方式、地址或二维码（均为清晰占位符）。

---

## 八、技术说明

- 纯 HTML + CSS + 原生 JS，无第三方运行时依赖；
- 字体通过 Google Fonts 引入（Playfair Display / Inter / Noto Serif SC / Noto Sans SC）；
- 图标为内联 SVG；世界地图与地球为 SVG/CSS 生成，无 WebGL；
- 遵守 `prefers-reduced-motion`；键盘可访问、可见焦点；对比度符合 WCAG AA 目标；
- 响应式：桌面 / 平板 / 手机自适应，移动端地图自动改为区域列表。
