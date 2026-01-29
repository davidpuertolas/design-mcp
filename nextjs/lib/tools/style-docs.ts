async function _search_style_docs(component_name: string): Promise<string> {
  const component = component_name.toLowerCase().trim().replace(/\s+/g, '-');
  const url = `https://ui.shadcn.com/docs/components/base/${component}.md`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'MCP-Design-Architect/1.0',
      },
      next: { revalidate: 3600 }, // Cache por 1 hora
    });
    
    if (response.status === 200) {
      const text = await response.text();
      return `DOCS FOUND for '${component}':\n\n${text.slice(0, 5000)}`;
    } else if (response.status === 404) {
      return `No documentation found for component '${component}' at ${url}. Try a more generic name.`;
    } else {
      return `Error fetching docs: HTTP ${response.status}`;
    }
  } catch (error: any) {
    return `Error connecting to documentation server: ${error.message}`;
  }
}

export async function search_style_docs(component_name: string): Promise<string> {
  return await _search_style_docs(component_name);
}

