# web-content-extract-mcp

[![npm version](https://img.shields.io/npm/v/web-content-extract-mcp.svg)](https://www.npmjs.com/package/web-content-extract-mcp)
[![License](https://img.shields.io/npm/l/web-content-extract-mcp.svg)](LICENSE)

一个使用 [web-content-extract](https://www.npmjs.com/package/web-content-extract) 库提供网页内容提取功能的模型上下文协议（MCP）服务器。

## 🚀 特性

- ✅ **纯净内容提取**：使用 Mozilla Readability 从网页中提取主要内容，过滤广告、导航和其他非必要元素
- ✅ **SEO 元数据提取**：全面的 SEO 元数据提取，包括：
  - 标准 meta 标签（标题、描述、关键词、作者）
  - Open Graph 元数据
  - Schema.org itemprop 元数据
  - rel="author"链接
  - 时间标签中的发布日期
- ✅ **多种输出格式**：支持 Markdown、YAML Front Matter 和 JSON 输出
- ✅ **MCP 集成**：通过模型上下文协议与 AI 助手无缝集成
- ✅ **CLI 访问**：可通过 npx 直接使用，无需安装

## 📦 安装

### 作为 MCP 服务器

要将其用作 MCP 服务器，请在 MCP 设置中进行配置：

```json
{
  "mcpServers": {
    "web-extract": {
      "command": "npx",
      "args": ["web-content-extract-mcp"],
      "disabled": false,
      "alwaysAllow": [],
      "disabledTools": []
    }
  }
}
```

### 直接安装

```bash
npm install web-content-extract-mcp
```

## 🛠 使用

配置为 MCP 服务器后，您可以使用`extract_web_content`工具：

```javascript
// 提取内容（默认：包含SEO元数据，Markdown格式）
{
  "url": "https://example.com"
}

// 提取不包含SEO元数据的内容
{
  "url": "https://example.com",
  "includeSeo": false
}

// 以JSON格式提取内容
{
  "url": "https://example.com",
  "format": "json"
}
```

### 命令行使用

您也可以直接通过 npx 使用：

```bash
npx web-content-extract-mcp
```

## 📚 API

### `extract_web_content` 工具

**参数：**

- `url` (字符串，必需)：要提取内容的网页 URL
- `includeSeo` (布尔值，可选)：是否包含 SEO 元数据（默认：true）
- `format` (枚举: "markdown" | "json"，可选)：输出格式（默认："markdown"）

**返回：**

- 指定格式的纯净提取内容
- 请求时的 SEO 元数据（默认行为）

## 🧪 开发

### 前提条件

- Node.js 16+
- npm 或 yarn

### 设置

```bash
git clone https://github.com/Amoyens1s/web-content-extract-mcp.git
cd web-content-extract-mcp
npm install
npm run build
```

### 构建

```bash
npm run build
```

### 本地运行

```bash
npm start
```

## 🤝 贡献

欢迎贡献！请随时提交问题、功能请求和拉取请求。

1. Fork 仓库
2. 创建您的功能分支 (`git checkout -b feature/amazing-feature`)
3. 提交您的更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 打开拉取请求

## 📄 许可证

MIT
