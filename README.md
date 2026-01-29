# Design Architect MCP Server

![MCP Server](static/mcp.png)

MCP (Model Context Protocol) server for architectural design that helps maintain design consistency across your entire project and transforms junior developers into seniors.

## What does this server do?

This MCP server acts as a **Design Architect** that:

- 📚 **Maintains a template database** with custom styles (buttons, cards, inputs, etc.)
- 🔍 **Searches real-time documentation** from popular UI libraries and component catalogs
- 🎨 **Orchestrates design** by analyzing code and suggesting premium animated components
- ✨ **Generates implementation plans** with detailed technical specifications
- 🚀 **Transforms junior developers into seniors** by providing expert-level design guidance and best practices

## Remote Installation

```bash
npx pikasso-mcp@latest
```

Ready to use! 🚀

## Local Execution

```bash
# Install dependencies
pip install fastmcp httpx

# Or with uv
uv pip install fastmcp httpx

# Run the server
python design-mcp.py

# Or with uv
uv run --with mcp design-mcp.py

# LAST: Add server to ~\.cursor\mcp.json
```
