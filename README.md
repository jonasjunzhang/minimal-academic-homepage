# Minimal Academic Homepage

一个内容优先、加载迅速、易于维护且对搜索引擎友好的极简学术主页模板（academic homepage template / researcher portfolio）。页面由原生 HTML、CSS 和本地图片组成，适合直接部署到 GitHub Pages，也适合网络条件较差的访问者。

## 个人模板定制说明

当前版本是 Jun Zhang（张峻）的个人定制版本，线上地址为 [https://home.j-zh.top/](https://home.j-zh.top/)。在通用模板基础上完成了以下定制：

- 填写个人简介、研究方向、联系方式、News、Projects 和 Experience。
- 使用个人头像，以及 Joy Future Academy、StepFun 和 Tencent ARC Lab 的机构 Logo。
- 展示从 Google Scholar 同步的 9 条论文与项目记录；默认按 Video LLMs、Foundation Models、RealTime / Streaming Video 分组展示卡片，可切换为与 Scholar「Sort by year」一致的列表。p-MoD 仅在时间模式展示。
- 将 SEO 占位内容替换为真实域名、姓名、研究方向、论文和机构信息，并使用 JSON-LD 建立实体关联。
- 配置 `CNAME`、`robots.txt`、包含头像信息的 `sitemap.xml`，以及仅在正式域名加载的 Statcounter。

更新论文或研究经历时，除页面可见内容外，还应同步更新 `index.html` 中的 JSON-LD；必要时更新 `ProfilePage.dateModified` 与 `sitemap.xml` 的 `<lastmod>`。

## 开发原则

- **内容优先的极简主义**：以白色背景、清晰的字体层级和克制的留白突出研究者本人及其工作，不添加与内容无关的装饰或交互。
- **把加载速度当作功能**：不使用框架、外部字体或 CDN；仅用少量原生 JavaScript 切换论文视图并异步加载 GitHub Star，采用系统字体和压缩后的本地图片，减少网络请求与渲染延迟。个人版本的统计脚本仅在正式域名加载。
- **桌面优先，完整响应式**：优先保证电脑端的信息密度与阅读节奏，同时使用弹性网格和少量媒体查询适配手机，不维护两套页面。
- **直接编辑，容易扩展**：个人信息和所有条目集中在 `index.html`，视觉规则集中在 `styles.css`；News、Projects 和 Experience 都使用可复制的语义化区块。
- **语义与可访问性优先**：使用合适的标题层级、`time`、图片替代文本、键盘焦点样式和 `prefers-reduced-motion`，让页面在不同设备和辅助技术中保持可用。
- **保持部署无关**：图片、样式和页内链接均使用相对路径，不绑定域名、构建平台或服务端环境。

Contributor 添加功能时，应优先使用原生 HTML 和 CSS，只有在明确解决实际问题时才引入脚本或第三方依赖；新增资源应尽量保存在本地并压缩，同时检查桌面端和手机端的可读性。

## 模板特性

- 个人简介、照片，以及 Google Scholar、GitHub 和邮箱链接。
- News、Projects、Experience；Experience 支持本地机构 Logo。
- 内置 canonical、Open Graph、Twitter Card、`ProfilePage` / `Person` / `ScholarlyArticle` JSON-LD、`robots.txt` 和 XML sitemap。
- 白色背景的响应式单页设计，兼顾桌面端信息密度和手机端阅读体验。
- 零运行时依赖、零构建步骤，克隆后即可本地预览。
- 适用于个人域名、`username.github.io` 和 GitHub Pages 项目子路径。

## 目录结构

```text
.
├── index.html                    # 所有页面内容
├── robots.txt                    # 搜索引擎抓取与 sitemap 地址
├── sitemap.xml                   # 站点地图；部署前替换正式域名
├── styles.css                    # 视觉样式与响应式规则
├── publications.js               # 论文主题／时间视图切换
├── github-stars.js               # GitHub Star 异步加载与浏览器缓存
├── assets/
│   ├── profile-placeholder.svg   # 示例头像，请替换
│   └── logo-*.webp               # 可选的机构 Logo
├── .nojekyll                    # 防止 GitHub Pages 执行 Jekyll
└── README.md
```

## Contributor：环境配置

本项目没有构建步骤，也没有 npm/pip 依赖。你只需要：

1. Git，用于克隆与提交修改。
2. 任意现代浏览器。
3. 用于本地服务的 Python 3（可选，macOS/Linux 通常已安装）。

克隆仓库后进入目录：

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
cd YOUR_REPOSITORY
```

## 本地调试

在项目根目录运行：

```bash
python3 -m http.server 8000
```

然后访问 [http://localhost:8000](http://localhost:8000)。修改 HTML 或 CSS 后刷新页面即可看到结果，停止服务请按 `Ctrl+C`。

如果 Windows 上的 Python 命令是 `py`，使用：

```powershell
py -m http.server 8000
```

也可以使用 VS Code Live Server 等纯静态服务器。不建议双击 `index.html` 作为日常调试方式，因为本地文件协议与 GitHub Pages 的 HTTP 环境不完全相同。

## 填写个人信息

在 `index.html` 中搜索以下注释，即可快速定位：

| 要修改的内容 | 搜索标记 | 说明 |
| --- | --- | --- |
| 中英文姓名、职位、简介、个人链接 | `PERSONAL INFO START` | 同时修改 `<title>` 和 `description` |
| 新闻 | `NEWS START` | 复制一个 `<article class="news-item">` |
| 工作或学术经历 | `EXPERIENCE START` | 复制一个 `<article class="experience-item">` |
| 论文 | `PUBLICATIONS START` | 复制一个 `<article class="publication">` |
| 页脚 | `<footer>` | 更新年份和姓名 |

## SEO 配置（部署前必须完成）

模板已经提供完整的 SEO 骨架，但搜索引擎只能理解真实、与页面可见内容一致的信息。部署前请在整个项目中搜索 `YOUR_`、`YOUR-DOMAIN.example`、`Your Name`、`中文名`、`Your Institution` 和示例论文标题，逐项替换。

### 1. 页面标题与搜索摘要

在 `index.html` 的 `<head>` 中更新：

- `<title>`：建议使用“姓名（中文名）| 研究方向 + Researcher”，并确保姓名与页面唯一的 `<h1>` 一致。
- `meta description`：用自然语言概括当前职位、核心研究方向和代表作；不要堆砌关键词。
- `meta author`：填写公开姓名。
- `link rel="canonical"`：填写唯一的 HTTPS 正式主页地址，并保留结尾 `/`。

### 2. 社交分享信息

同步更新所有 `og:*` 和 `twitter:*` 字段。若有合适的公开图片，建议准备一张高质量社交分享图，并加入：

```html
<meta property="og:image" content="https://YOUR-DOMAIN.example/assets/og-image.jpg" />
<meta property="og:image:alt" content="Your Name — academic homepage" />
<meta name="twitter:image" content="https://YOUR-DOMAIN.example/assets/og-image.jpg" />
```

不要引用无法公开抓取的图片，也不要使用与本人无关的通用占位图。

### 3. 结构化数据

`index.html` 内的 `application/ld+json` 使用一个 `@graph` 关联以下实体：

- `WebSite`：帮助搜索引擎识别站点名称。
- `ProfilePage`：声明主页的核心实体是本人。
- `Person`：关联姓名、中文名、头像、职位、机构、学校、研究方向以及 Google Scholar / GitHub 等公开身份。
- `ScholarlyArticle`：将页面中的论文标题、年份和链接与本人关联。

每新增一篇论文，除了更新页面可见的 Projects 区块，也应复制一个 `ScholarlyArticle` 节点，并把它的 `@id` 加入 `ProfilePage.hasPart`。结构化数据必须与页面可见内容一致，不要加入未公开或无法验证的信息。

### 4. robots 与 sitemap

同时把正式域名写入：

- `robots.txt` 的 `Sitemap` 地址。
- `sitemap.xml` 的 `<loc>`。

如果主页 URL 或部署路径变化，这三处（canonical、robots、sitemap）必须一起更新。发布后可在 Google Search Console 和 Bing Webmaster Tools 提交 sitemap，并请求重新抓取主页。

### 5. 上线前检查

1. 确认生产地址无需登录、返回 HTTP 200，且没有 `noindex`。
2. 使用 Schema.org Validator 检查 JSON-LD 语法，并用 Google Rich Results Test 检查 Google 支持的结构化数据。
3. 搜索整个项目，确保没有遗留 `YOUR_` 或 `.example` 占位值。
4. 确保论文标题、机构全名、姓名变体和研究方向在页面可见正文中自然出现。
5. 在 Search Console 提交 sitemap。抓取、处理和排名需要时间；正确的 SEO 配置不能保证立即或固定排名。

### 替换照片

1. 准备一张竖版照片，建议比例为 `4:5`。
2. 将宽度压缩到约 `640px`，优先导出为 WebP，建议文件小于 `150 KB`。
3. 将文件保存为 `assets/profile.webp`。
4. 在 `index.html` 中把：

```html
src="./assets/profile-placeholder.svg"
```

改为：

```html
src="./assets/profile.webp"
```

并把 `alt="Portrait of Your Name"` 中的姓名改为你的姓名。不要把照片放在外部图床；本地图片通常更快、更可靠。

### 修改颜色和宽度

`styles.css` 开头的 `:root` 集中定义了设计变量：

```css
:root {
  --ink: #171714;
  --muted: #6f6e68;
  --line: #deddd7;
  --soft: #f4f3ee;
  --accent: #e44f2a;
  --page: 1240px;
}
```

只修改这几个值就可以完成大部分品牌定制。

### 添加招聘或重点提示

需要在个人简介后突出招聘、合作等信息时，可以使用模板内置的提示区块：

```html
<p class="hiring-note">
  <span class="hiring-note-label">Open positions</span>
  Add a concise hiring or collaboration message here.
</p>
```

不需要提示时，直接删除整个 `hiring-note` 段落即可。

## 添加 News

按照已有项目复制并修改：

```html
<article class="news-item">
  <time datetime="2026-08">Aug 2026</time>
  <p>Your update, with an optional <a href="#">link</a>.</p>
</article>
```

`datetime` 建议使用 `YYYY-MM` 或 `YYYY-MM-DD`，便于搜索引擎和辅助技术理解日期。

## 添加 Experience

复制一个完整的 `<article class="experience-item">...</article>` 区块，然后修改：

- `experience-logo`：默认显示机构缩写，也可以替换为本地 Logo 图片。
- `experience-period`：开始和结束时间；当前职位可使用 `Present`。
- `experience-location`：城市、国家或 `Remote`。
- `<h3>`：任职性质、团队和机构名称，机构可添加官网链接；可使用
  `Full-time · Research Team at Your Institution` 这样的紧凑格式。
- 最后一个 `<p>`：用一到两句话描述主要工作。

示例：

```html
<article class="experience-item">
  <div class="experience-logo" aria-hidden="true">
    <span>YI</span>
  </div>
  <div class="experience-meta">
    <p class="experience-period">
      <time datetime="2024-09">Sep 2024</time> — Present
    </p>
    <p class="experience-location">Your City</p>
  </div>
  <div class="experience-body">
    <h3>
      Full-time · Research Team
      <span>at <a href="#">Your Institution</a></span>
    </h3>
    <p>A concise description of your work and research focus.</p>
  </div>
</article>
```

### 添加机构 Logo

将机构 Logo 保存到 `assets/`，建议使用透明背景的横向 WebP 或 PNG，比例约为 `2:1`～`3:1`、宽度约 `240`～`360px`，并控制在 `40 KB` 以内。然后把缩写占位：

```html
<div class="experience-logo" aria-hidden="true">
  <span>YI</span>
</div>
```

替换为：

```html
<div class="experience-logo" aria-hidden="true">
  <img
    src="./assets/logo-your-institution.webp"
    alt=""
    width="320"
    height="120"
    loading="lazy"
  />
</div>
```

机构名称已经出现在同一条经历的标题中，因此 Logo 作为装饰图片使用空 `alt`，避免屏幕阅读器重复朗读。桌面端 Logo 容器固定为 `128px` 宽，高度自动与同一条经历的文字区域对齐，图片在白色留白中居中完整显示；手机端则使用紧凑的 `96 × 54px` 横向尺寸，避免长段文字把 Logo 拉得过高。`object-fit: contain` 会自动适配不同比例，无需为每个机构单独调整样式。

## 添加 Projects

论文信息仍集中在 `index.html`，每篇论文只有一个 `<article class="publication">`。默认显示主题卡片；`publications.js` 在切换时移动同一组节点，不重复维护论文信息。

复制完整的 `<article class="publication">...</article>` 区块到相应的 `.topic-grid`，然后修改：

- `venue`：会议/期刊与年份。
- `<h4>` 中的 `paper-name` 与 `paper-subtitle`：项目名和论文副标题。
- `authors`：作者列表，用 `<strong>` 标记你的姓名；作者仅在时间模式显示。
- `paper-links`：Paper、Code、Project 等链接，不需要的按钮可直接删除。
- `data-topic`：`video`、`foundation` 或 `streaming`；主题内顺序以 HTML 中的顺序为准。
- `data-year-order`：Google Scholar「Sort by year」中的完整顺序，须逐条核对同一年内的顺序。时间模式不再按年份重新排序。

只在时间模式显示的论文放在 `#publications-year` 中，不设置 `data-topic`。更新后同步修改 JSON-LD 和 sitemap 日期，并检查两个视图。当前数据于 2026-12-09 核对，后续 Scholar 更新需要再次同步。

Projects 内指向 GitHub 仓库的 Code 链接自动显示 `Code ☆ 数量`。`github-stars.js` 在页面资源加载完成后，从公开 GitHub API 获取 Star，每次最多并发两个请求，单次请求 3.5 秒超时。结果按仓库缓存在访客的 `localStorage` 中，有效期 1 小时；过期后先显示旧值，再尝试刷新。请求失败、被限流或 API 不可达时保留缓存；没有缓存时保留普通 Code 链接。不需要服务端、Token 或为数字更新提交 commit。新增 Code 链接沿用现有 GitHub 仓库地址格式即可。

## GitHub Pages 部署

这是纯静态项目，可直接从分支根目录发布，不需要 GitHub Actions 或构建产物。

1. 在 GitHub 新建一个仓库，并将本项目推送到 `main` 分支。
2. 进入仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 的 Source 中选择 **Deploy from a branch**。
4. Branch 选择 `main`，目录选择 `/(root)`，点击 **Save**。
5. 稍等片刻，Pages 页面会显示公开地址。

如果仓库名为 `YOUR_USERNAME.github.io`，地址通常为：

```text
https://YOUR_USERNAME.github.io/
```

如果是普通项目仓库，地址通常为：

```text
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY/
```

模板中的 CSS、图片和页内链接全部使用相对路径，因此无需为项目子路径修改代码。

详细说明可查看 [GitHub 官方文档：Configuring a publishing source for your GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

### 自定义域名（可选）

在 **Settings → Pages → Custom domain** 中填写域名，按 GitHub 提示配置 DNS。建议开启 **Enforce HTTPS**。如果希望把域名配置也纳入版本控制，可在根目录添加文件 `CNAME`，内容只写域名，例如 `academic.example.com`。

## 提交前检查

- 在宽度约 `375px` 的手机视图和宽度约 `1440px` 的桌面视图中各检查一次。
- 逐个点击 Scholar、GitHub、Email 以及每篇论文的链接。
- 检查照片 `alt` 文本、页面 `<title>` 和 `description`。
- 确保没有遗留 `href="#"`、`Your Name` 或 `you@example.com` 等占位内容。
- 压缩图片，并保持所有资源在本地，避免引入外部字体或不必要的脚本。

## License

你可以自由使用、修改和发布这个模板。如果准备对外开源，建议根据你的需求补充正式的 `LICENSE` 文件。
