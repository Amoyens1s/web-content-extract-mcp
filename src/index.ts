#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { extractContent } from "web-content-extract";

// Create an MCP server
const server = new McpServer({
  name: "web-extract-mcp-server",
  version: "1.0.0"
});

// Add a tool for extracting web content
server.tool(
  "extract_web_content",
  {
    url: z.string().url().describe("The URL of the web page to extract content from"),
    includeSeo: z.boolean().optional().describe("Whether to include SEO metadata in the output (default: false)"),
    format: z.enum(["markdown", "json"]).optional().describe("Output format (default: markdown)")
  },
  async ({ url, includeSeo = false, format = "markdown" }) => {
    try {
      // Extract content using web-content-extract library
      const result = await extractContent(url, includeSeo);
      
      // Format the output based on the requested format
      let output: string;
      if (format === "json") {
        output = JSON.stringify(result, null, 2);
      } else {
        // For markdown format, we can include SEO metadata as YAML front matter if requested
        if (includeSeo && result.seo) {
          output = `---
title: ${result.title || ''}
${result.seo.title ? `seo_title: ${result.seo.title}` : ''}
${result.seo.description ? `description: ${result.seo.description}` : ''}
${result.seo.keywords ? `keywords: ${result.seo.keywords}` : ''}
${result.seo.author ? `author: ${result.seo.author}` : ''}
${result.seo.publishedTime ? `published_time: ${result.seo.publishedTime}` : ''}
${result.seo.siteName ? `site_name: ${result.seo.siteName}` : ''}
${result.seo.language ? `language: ${result.seo.language}` : ''}
---

${result.content}`;
        } else {
          output = result.content;
        }
      }
      
      return {
        content: [
          {
            type: "text",
            text: output
          }
        ]
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error extracting content: ${error instanceof Error ? error.message : String(error)}`
          }
        ],
        isError: true
      };
    }
  }
);

// Start receiving messages on stdin and sending messages on stdout
async function startServer() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error('Web Extract MCP server running on stdio');
}

startServer().catch(console.error);