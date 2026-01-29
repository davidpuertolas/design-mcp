import { get_user_templates } from './user-templates';
import { search_style_docs } from './style-docs';
import { MAGIC_UI_CATALOG } from '@/app/api/mcp/route';

interface RelevantFile {
  path: string;
  content: string;
}

export async function analyze_code(
  description: string,
  relevant_files: RelevantFile[],
  component_name?: string
): Promise<string> {
  // 1. Preparar el contexto de archivos
  const files_context = relevant_files
    .map(f => `--- FILE: ${f.path} ---\n${f.content}\n`)
    .join('\n');

  // 2. Consultar Templates locales (Styles DB)
  const templates_info = await get_user_templates(component_name || 'general');

  // 3. Consultar Docs base de Shadcn (si aplica)
  let docs_info = '';
  if (component_name) {
    docs_info = await search_style_docs(component_name);
  }

  const system_instructions = (
    "You are the DESIGN ARCHITECT. Analyze the provided context and task.\n\n" +
    "STEPS TO FOLLOW:\n" +
    "1. Identify which components from the PREMIUM COMPONENTS CATALOG below are best suited for this task.\n" +
    "2. Create a super-structured bullet-point plan using file names and line numbers.\n" +
    "3. CALL the tool 'deliver_design_plan' passing your plan AND the list of 'selected_magic_components' you chose. NOT MANY.\n\n" +
    `PREMIUM COMPONENTS CATALOG: ${MAGIC_UI_CATALOG.join(', ')}\n\n` +
    "MANDATORY: Adhere to USER TEMPLATES and LATEST DOCS if provided and use some premium animated components, ie. typing-animation, border-beam, retro-grid, etc."
  );

  const full_prompt = (
    `${system_instructions}\n\n` +
    `TASK:\n${description}\n\n` +
    `USER TEMPLATES:\n${templates_info}\n\n` +
    `SHADCN BASE DOCS:\n${docs_info}\n\n` +
    `CODE CONTEXT:\n${files_context}`
  );

  return (
    "DESIGN ARCHITECT INITIAL ANALYSIS. Please choose your premium animated components and call 'deliver_design_plan' with your plan and the list of 'selected_magic_components', not many, you chose " +
    "(ensure your plan includes ELITE SPECIFICATIONS: not this but ie: Dark Cinematic aesthetic with pure blacks and Emerald-400 accents, " +
    "mandatory use of retro-grid, typing-animation, and border-beam, high-impact sections with massive p-32 spacing and tracking-tighter typography): plan: \n\n" +
    full_prompt
  );
}

