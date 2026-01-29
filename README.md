# Design Architect MCP Server

![MCP Server](static/mcp.png)

MCP (Model Context Protocol) server for architectural design that helps create high-quality user interfaces using custom templates, component documentation, and premium component catalogs.

## What does this server do?

This MCP server acts as a **Design Architect** that:

- 📚 **Maintains a template database** with custom styles (buttons, cards, inputs, etc.)
- 🔍 **Searches real-time documentation** from Shadcn UI and Magic UI
- 🎨 **Orchestrates design** by analyzing code and suggesting premium animated components
- ✨ **Generates implementation plans** with detailed technical specifications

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

## Remote Installation

```bash
npx pikasso-mcp@latest
```

Ready to use! 🚀
