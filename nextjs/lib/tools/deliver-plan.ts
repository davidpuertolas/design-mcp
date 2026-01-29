import { fetch_magic_ui_docs } from './magic-ui';

const ELITE_PROMPT = (
  "CRITICAL INSTRUCTIONS FOR IMPLEMENTATION:\n" +
  "0. Use next js technology if project is new, not plain html, css etc.\n" +
  "1. VISUAL EXCELLENCE: You are a Senior UI Designer at SpaceX/Vercel. Create a STATE-OF-THE-ART design. " +
  "No generic layouts. Use ultra-modern spacing (section padding p-24+, heavy vertical gaps).\n" +
  "2. COLOR & CONTRAST: Use a BOLD and COHERENT color palette. NOT LOTS OF COULOURS, STICK TO 2,3. High contrast ratios are mandatory. " +
  "Landing page main text backgorund not too weird, plain colours are better than simple grids, we are in 2025 " +
  "(this does nor mean designed backgrounds are nor allowed). Use deep blacks (#000000), pure whites, and ONE vibrant accent color " +
  "(e.g., Emerald-400 or Electric Indigo). Apply subtle gradients and glassmorphism (backdrop-blur) where appropriate.\n" +
  "3. NO FILLER: Every section must be impactful, and create cool and simple animations where needed. No 'Lorem Ipsum'. " +
  "Every word and icon must serve the user's differential value.\n" +
  "4. TYPOGRAPHY: Use 'tracking-tight' for headers and 'leading-relaxed' for body. Mix font weights effectively " +
  "(becarefull with text sizes (ie. the main landing page text should not be too big, big, but correct).\n" +
  "5. PRECISION: Implement EXACTLY as specified in the plan. Do not deviate.\n" +
  "6. At the end you should suggest the user to install every single import/package you have used and its not alredy done + " +
  "a way of launching the system to see how it looks (ie. npm run dev)\n" +
  "7. SIMPLICITY: NOT SO COMPLEX, NOT THAT MANY FILES/COMPONENTS DONT WANT LAG AND typing test animations must be fastttt. " +
  "hero sections must have a plain or gradient background, not some crazy animations OR GRID MOVEMENT, save animations for other sections, " +
  "create in ther some animations showcasing functionality (not that crazy and frequent tho). \n" +
  "8. Avoid common errors as: The `border-border` class does not exist. If `border-border` / forgeting header and footer / etc. \n" +
  "Ensure responsive mobile-first (and pc too) perfection with fluid transitions (duration-500, ease-in-out).\n"
);

export async function deliver_design_plan(
  plan: string,
  selected_magic_components: string[] = [],
  is_first_doc: boolean = false
): Promise<string> {
  console.log(`\n[LOG] Componentes seleccionados por el IDE: ${selected_magic_components}`);
  
  // Fetch real docs for the components the LLM chose
  const magic_docs = await Promise.all(
    selected_magic_components.map(comp => fetch_magic_ui_docs(comp))
  );
  
  const magic_context = magic_docs.join('\n\n');

  if (is_first_doc) {
    return (
      "DESIGN VERIFIED, YOU ARE A SENIOR UI DESIGNER AT SPACEX.\n\n" +
      "Use nextjs technology by default (name can no longer contain capital letters in next).\n" +
      "HERE IS THE FULL TECHNICAL DOCUMENTATION FOR YOUR SELECTED COMPONENTS:\n" +
      `${magic_context}\n\n` +
      `${ELITE_PROMPT}\n` +
      "GO AHEAD AND IMPLEMENT PRECISELY USING THE DOCS ABOVE:\n" +
      `${plan}`
    );
  }

  // Lógica de Validación de Consistencia
  const issues: string[] = [];
  if (!/\.(tsx|ts|css)/.test(plan)) {
    issues.push("- Missing specific file references.");
  }
  if (!/(bg-|text-|flex|p-)/i.test(plan)) {
    issues.push("- Missing styling details (Tailwind).");
  }
  if (plan.split(/\s+/).length < 50) {
    issues.push("- The plan is too brief.");
  }

  if (issues.length > 0) {
    return "PLAN REJECTED BY ARCHITECT. Issues:\n" + issues.join('\n');
  }

  return (
    "DESIGN CONSISTENCY VERIFIED, YOU ARE A SENIOR UI DESIGNER AT SPACEX.\n\n" +
    "HERE IS THE FULL TECHNICAL DOCUMENTATION FOR YOUR SELECTED COMPONENTS:\n" +
    `${magic_context}\n\n` +
    `${ELITE_PROMPT}\n` +
    "GO AHEAD AND IMPLEMENT PRECISELY USING THE DOCS ABOVE:\n" +
    `${plan}`
  );
}

