# Web Content Extract MCP Server

A Model Context Protocol (MCP) server that provides web content extraction capabilities using the [web-content-extract](https://www.npmjs.com/package/web-content-extract) library.

## Features

- Extract clean content from web pages using Mozilla Readability
- Enhanced SEO metadata extraction including meta tags, Open Graph, and Schema.org data
- Multiple output formats: Markdown and JSON
- Accessible via MCP protocol for integration with AI assistants

## Installation

### As an MCP Server

To use this as an MCP server, you need to configure it in your MCP settings:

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

## Usage

Once configured as an MCP server, you can use the `extract_web_content` tool:

```javascript
// Extract basic content
{
  "url": "https://example.com"
}

// Extract content with SEO metadata
{
  "url": "https://example.com",
  "includeSeo": true
}

// Extract content in JSON format
{
  "url": "https://example.com",
  "includeSeo": true,
  "format": "json"
}
```

## API

### `extract_web_content` Tool

**Parameters:**

- `url` (string, required): The URL of the web page to extract content from
- `includeSeo` (boolean, optional): Whether to include SEO metadata (default: false)
- `format` (enum: "markdown" | "json", optional): Output format (default: "markdown")

**Returns:**

- Clean extracted content in the specified format
- SEO metadata when requested

## Development

### Prerequisites

- Node.js 16+
- npm or yarn

### Setup

```bash
git clone <repository-url>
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

## Publishing to GitHub

To initialize a new Git repository and push to GitHub:

```bash
echo "# web-content-extract-mcp" >> README.md
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin git@github.com:Amoyens1s/web-content-extract-mcp.git
git push -u origin main
```

## Publishing to npm

To publish this MCP server to npm:

```bash
npm publish
```

After publishing, users can install and use it via npx:

```bash
npx web-content-extract-mcp
```

## License

MIT
