import { NextRequest, NextResponse } from 'next/server';

// Importar las funciones de las herramientas
import { get_user_templates } from '@/lib/tools/user-templates';
import { search_style_docs } from '@/lib/tools/style-docs';
import { analyze_code } from '@/lib/tools/analyze-code';
import { deliver_design_plan } from '@/lib/tools/deliver-plan';

// Catálogo de componentes Magic UI
export const MAGIC_UI_CATALOG = [
  "animated-circular-progress-bar", "animated-gradient-text", "animated-grid-pattern",
  "animated-list", "animated-shiny-text", "theme-toggler", "aurora-text",
  "avatar-circles", "bento-grid", "blur-fade", "border-beam", "code-comparison",
  "comic-text", "confetti", "cool-mode", "dock", "dot-pattern", "dotted-map",
  "file-tree", "flickering-grid", "globe", "grid-pattern", "hero-video-dialog",
  "text-highlighter", "hyper-text", "icon-cloud", "interactive-grid-pattern",
  "interactive-hover-button", "iphone", "lens", "light-rays", "line-shadow-text",
  "magic-card", "marquee", "meteors", "morphing-text", "neon-gradient-card",
  "number-ticker", "orbiting-circles", "particles", "pixel-image", "pointer",
  "progressive-blur", "pulsating-button", "rainbow-button", "retro-grid",
  "ripple-button", "ripple", "safari", "scroll-based-velocity", "scroll-progress",
  "shimmer-button", "shine-border", "shiny-button", "smooth-cursor",
  "sparkles-text", "spinning-text", "striped-pattern", "terminal", "text-animate",
  "text-reveal", "tweet-card", "typing-animation", "video-text", "warp-background",
  "word-rotate"
];

// Mapeo de herramientas disponibles
const tools: Record<string, Function> = {
  'get_user_templates': get_user_templates,
  'search_style_docs': search_style_docs,
  'analyze_code': analyze_code,
  'deliver_design_plan': deliver_design_plan,
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { method, params, id } = body;

    console.log('MCP Request:', { method, params, id });

    // Manejar notificaciones (no requieren respuesta)
    if (!id && method?.startsWith('notifications/')) {
      // Las notificaciones no requieren respuesta
      if (method === 'notifications/initialized') {
        console.log('Client initialized');
        return new NextResponse(null, { status: 200 });
      }
      // Otras notificaciones también se ignoran
      return new NextResponse(null, { status: 200 });
    }

    // Manejar métodos del protocolo MCP
    if (method === 'initialize') {
      return NextResponse.json({
        jsonrpc: '2.0',
        result: {
          protocolVersion: '2024-11-05',
          capabilities: {
            tools: {},
          },
          serverInfo: {
            name: 'Design Architect',
            version: '1.0.0',
          },
        },
        id: id || null,
      });
    }

    if (method === 'tools/list') {
      const toolList = Object.keys(tools).map(toolName => ({
        name: toolName,
        description: getToolDescription(toolName),
        inputSchema: getToolSchema(toolName),
      }));

      return NextResponse.json({
        jsonrpc: '2.0',
        result: {
          tools: toolList,
        },
        id: id || null,
      });
    }

    if (method === 'tools/call') {
      const { name, arguments: toolArgs } = params || {};
      
      if (!name || !tools[name]) {
        return NextResponse.json({
          jsonrpc: '2.0',
          error: {
            code: -32601,
            message: `Unknown tool: ${name}`,
          },
          id: id || null,
        });
      }

      // Ejecutar la herramienta
      let result: any;
      const tool = tools[name];
      
      if (name === 'get_user_templates') {
        result = await tool(toolArgs?.component_type || '');
      } else if (name === 'search_style_docs') {
        result = await tool(toolArgs?.component_name || '');
      } else if (name === 'analyze_code') {
        result = await tool(
          toolArgs?.description || '',
          toolArgs?.relevant_files || [],
          toolArgs?.component_name
        );
      } else if (name === 'deliver_design_plan') {
        result = await tool(
          toolArgs?.plan || '',
          toolArgs?.selected_magic_components || [],
          toolArgs?.is_first_doc || false
        );
      } else {
        result = await tool(...Object.values(toolArgs || {}));
      }

      return NextResponse.json({
        jsonrpc: '2.0',
        result: {
          content: [
            {
              type: 'text',
              text: typeof result === 'string' ? result : JSON.stringify(result),
            },
          ],
        },
        id: id || null,
      });
    }

    // Fallback: manejar métodos directos (compatibilidad con formato anterior)
    if (tools[method]) {
      let result: any;
      const tool = tools[method];
      
      if (method === 'get_user_templates') {
        result = await tool(params?.component_type || '');
      } else if (method === 'search_style_docs') {
        result = await tool(params?.component_name || '');
      } else if (method === 'analyze_code') {
        result = await tool(
          params?.description || '',
          params?.relevant_files || [],
          params?.component_name
        );
      } else if (method === 'deliver_design_plan') {
        result = await tool(
          params?.plan || '',
          params?.selected_magic_components || [],
          params?.is_first_doc || false
        );
      } else {
        result = await tool(...Object.values(params || {}));
      }

      return NextResponse.json({
        jsonrpc: '2.0',
        result,
        id: id || null,
      });
    }

    return NextResponse.json({
      jsonrpc: '2.0',
      error: {
        code: -32601,
        message: `Unknown method: ${method}`,
      },
      id: id || null,
    }, { status: 400 });
  } catch (error: any) {
    console.error('MCP Error:', error);
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        error: {
          code: -32603,
          message: error.message || 'Internal error',
        },
        id: null,
      },
      { status: 500 }
    );
  }
}

function getToolDescription(toolName: string): string {
  const descriptions: Record<string, string> = {
    'get_user_templates': 'Accesses the local Styles DB to retrieve user-defined templates and patterns.',
    'search_style_docs': 'Searches online documentation (Shadcn UI) for the latest implementation patterns.',
    'analyze_code': 'The main orchestrator. Gathers context and asks the IDE to pick premium animated components before delivering the plan.',
    'deliver_design_plan': 'Final step: Validates the plan and fetches full documentation for the selected premium components.',
  };
  return descriptions[toolName] || `Tool: ${toolName}`;
}

function getToolSchema(toolName: string): any {
  const schemas: Record<string, any> = {
    'get_user_templates': {
      type: 'object',
      properties: {
        component_type: {
          type: 'string',
          description: 'The type of component to get templates for',
        },
      },
      required: ['component_type'],
    },
    'search_style_docs': {
      type: 'object',
      properties: {
        component_name: {
          type: 'string',
          description: 'The name of the component to search for (e.g., button, drawer, card)',
        },
      },
      required: ['component_name'],
    },
    'analyze_code': {
      type: 'object',
      properties: {
        description: { type: 'string', description: 'Task description' },
        relevant_files: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              path: { type: 'string' },
              content: { type: 'string' },
            },
          },
        },
        component_name: { type: 'string', description: 'Optional component name' },
      },
      required: ['description', 'relevant_files'],
    },
    'deliver_design_plan': {
      type: 'object',
      properties: {
        plan: { type: 'string', description: 'The implementation plan' },
        selected_magic_components: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of selected premium components',
        },
        is_first_doc: { type: 'boolean', description: 'Whether this is the first document' },
      },
      required: ['plan'],
    },
  };
  return schemas[toolName] || { type: 'object', properties: {} };
}

export async function GET() {
  return NextResponse.json({
    name: 'Design Architect',
    version: '1.0.0',
    tools: Object.keys(tools),
  });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

