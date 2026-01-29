import { MAGIC_UI_CATALOG } from '@/app/api/mcp/route';

export async function fetch_magic_ui_docs(component_name: string): Promise<string> {
  const url = `https://magicui.design/docs/components/${component_name}.md`;
  
  console.log(`[LOG] Intentando obtener componente: ${component_name}`);
  console.log(`[LOG] URL: ${url}`);
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'MCP-Design-Architect/1.0',
      },
      next: { revalidate: 3600 }, // Cache por 1 hora
    });
    
    console.log(`[LOG] Status Code: ${response.status}`);
    
    if (response.status === 200) {
      const text = await response.text();
      const content_preview = text.slice(0, 100).replace(/\n/g, ' ');
      console.log(`[LOG] Éxito! Contenido (preview): ${content_preview}...`);
      return `### COMPONENT DOCS: ${component_name}\n\n${text.slice(0, 5000)}`;
    }
    
    console.log(`[LOG] Error: No se encontró el archivo (404) o error del servidor (${response.status})`);
    return `### COMPONENT DOCS: ${component_name} (NOT FOUND at ${url} - Status: ${response.status})`;
  } catch (error: any) {
    console.log(`[LOG] EXCEPCIÓN al conectar con ${component_name}: ${error.message}`);
    return `### COMPONENT DOCS: ${component_name} (CONNECTION ERROR: ${error.message})`;
  }
}

export { MAGIC_UI_CATALOG };

