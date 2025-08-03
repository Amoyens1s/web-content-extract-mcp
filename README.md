# web-content-extract-mcp

[![npm version](https://img.shields.io/npm/v/web-content-extract-mcp.svg)](https://www.npmjs.com/package/web-content-extract-mcp)
[![License](https://img.shields.io/npm/l/web-content-extract-mcp.svg)](LICENSE)

A Model Context Protocol (MCP) server that provides web content extraction capabilities using the [web-content-extract](https://www.npmjs.com/package/web-content-extract) library.

## 🚀 Features

- ✅ **Clean Content Extraction**: Extract main content from web pages using Mozilla Readability, filtering out ads, navigation, and other non-essential elements
- ✅ **SEO Metadata Extraction**: Comprehensive SEO metadata extraction including:
  - Standard meta tags (title, description, keywords, author)
  - Open Graph metadata
  - Schema.org itemprop metadata
  - rel="author" links
  - time tags for publication dates
- ✅ **Multiple Output Formats**: Support for Markdown, YAML Front Matter, and JSON output
- ✅ **MCP Integration**: Seamlessly integrate with AI assistants through the Model Context Protocol
- ✅ **CLI Access**: Can be used directly via npx without installation

## 📦 Installation

### As an MCP Server

To use this as an MCP server, configure it in your MCP settings:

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

### Direct Installation

```bash
npm install web-content-extract-mcp
```

## 🛠 Usage

Once configured as an MCP server, you can use the `extract_web_content` tool:

```javascript
// Extract content (default: with SEO metadata, in Markdown format)
{
  "url": "https://example.com"
}

// Extract content without SEO metadata
{
  "url": "https://example.com",
  "includeSeo": false
}

// Extract content in JSON format
{
  "url": "https://example.com",
  "format": "json"
}
```

### Command Line Usage

You can also use it directly via npx:

```bash
npx web-content-extract-mcp
```

## 📚 API

### `extract_web_content` Tool

**Parameters:**

- `url` (string, required): The URL of the web page to extract content from
- `includeSeo` (boolean, optional): Whether to include SEO metadata (default: true)
- `format` (enum: "markdown" | "json", optional): Output format (default: "markdown")

**Returns:**

- Clean extracted content in the specified format
- SEO metadata when requested (default behavior)

## 🧪 Development

### Prerequisites

- Node.js 16+
- npm or yarn

### Setup

```bash
git clone https://github.com/Amoyens1s/web-content-extract-mcp.git
cd web-content-extract-mcp
npm install
npm run build
```

### Building

```bash
npm run build
```

### Running Locally

```bash
npm start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, and pull requests.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a pull request

## 📄 License

MIT
