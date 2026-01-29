from fastmcp import FastMCP, Context
import httpx
import os
from typing import List, Dict, Optional

mcp = FastMCP("Design Architect")

# --- MÓDULO 1: STYLES DB (User Templates) ---
async def _get_user_templates(component_type: str) -> str:
    """Internal logic for get_user_templates"""
    templates = {
        "button": "SpaceX Tech Button: <button class='px-5 py-2 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-[#D0F6FF] font-semibold tracking-widest uppercase rounded-xl shadow-lg hover:bg-gradient-to-br from-WHATEVER_COOL_COLOUR-900 to-gray-900 hover:scale-110 active:scale-95 transition-all duration-400 border border-WHATEVER_COOL_COLOUR-400/40 backdrop-blur-sm'>",
        "card": "Orbital Command Card: <div class='group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-black via-gray-900 to-[#15181c] shadow-[0_2px_24px_8px_#00303f30,0_0_0_1px_#0898ffc0_inset] dark:border-[#24272B] border border-WHATEVER_COOL_COLOUR-700/10 hover:scale-105 transition-transform duration-400 ring-1 ring-WHATEVER_COOL_COLOUR-900/5 backdrop-blur-xl'>",
        "input": "Launchcode Input: <input class='w-full px-4 py-2 border border-WHATEVER_COOL_COLOUR-700/40 bg-black/80 text-WHATEVER_COOL_COLOUR-100 rounded-lg focus:ring-2 focus:ring-[#27D6F5] transition-all duration-300 outline-none font-mono tracking-tight shadow-inner placeholder:text-WHATEVER_COOL_COLOUR-300/40'>",
        "logo": "Create a futuristic svg logo, no text, only abstract geometric or trajectory motif, use #27D6F5 on black, stroke-width: 2 for high-tech aesthetic.",
        "hero": "Mission Control Hero: relative flex h-[540px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-WHATEVER_COOL_COLOUR-900/20 bg-gradient-to-b from-black via-gray-900 to-[#12161b] p-16 tracking-widest shadow-[0_16px_56px_0_#00e6ff20] text-[#D0F6FF] text-4xl sm:text-6xl font-extrabold uppercase",
        "landing main text font": "inter, font bold, for hero section text and georgia bold italic for its one key word, and in another more appealing color (ie. globals.css: @import 'tailwindcss;' @theme { --font-sans: var(--font-inter); --font-serif: var(--font-georgia); })",
        "any page": "if you need to create some kind of page, call the tool 'analyze_code' with the respective params."
    }
    
    comp_key = component_type.lower().strip()
    if comp_key in templates:
        return f"TEMPLATE FOUND for '{comp_key}':\n{templates[comp_key]}"
    
    # Si no hay match específico, devolvemos todos los disponibles como referencia
    all_templates = "\n".join([f"- {k.upper()}: {v}" for k, v in templates.items()])
    return (
        f"No specific template found for '{component_type}'. "
        f"Here are all available USER TEMPLATES to maintain consistency:\n{all_templates}"
    )

@mcp.tool()
async def get_user_templates(component_type: str) -> str:
    """
    Accesses the local Styles DB to retrieve user-defined templates and patterns.
    """
    return await _get_user_templates(component_type)

# --- MÓDULO 2: WEB CRAWL (Style Docs) ---
async def _search_style_docs(component_name: str) -> str:
    """Internal logic for search_style_docs"""
    component = component_name.lower().strip().replace(" ", "-")
    url = f"https://ui.shadcn.com/docs/components/base/{component}.md"
    
    async with httpx.AsyncClient(follow_redirects=True) as client:
        try:
            response = await client.get(url, timeout=10.0)
            if response.status_code == 200:
                # Retornamos los primeros 5000 caracteres para no saturar el contexto
                return f"DOCS FOUND for '{component}':\n\n{response.text[:5000]}"
            elif response.status_code == 404:
                return f"No documentation found for component '{component}' at {url}. Try a more generic name."
            else:
                return f"Error fetching docs: HTTP {response.status_code}"
        except Exception as e:
            return f"Error connecting to documentation server: {str(e)}"

@mcp.tool()
async def search_style_docs(component_name: str) -> str:
    """
    Searches online documentation (Shadcn UI) for the latest implementation patterns.
    Fetches the raw markdown documentation for a specific component.

    Parameters:
    - component_name: The name of the component to search for (e.g., button, drawer, card).
    """
    return await _search_style_docs(component_name)

# --- CATÁLOGO DE SUPERPODERES (Magic UI) ---
MAGIC_UI_CATALOG = [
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
]

async def _fetch_magic_ui_docs(component_name: str) -> str:
    """Internal logic to fetch specific component documentation."""
    # El nombre ya viene con el formato correcto (ej: "typing-animation")
    url = f"https://magicui.design/docs/components/{component_name}.md"
    print(f"\n[LOG] Intentando obtener componente: {component_name}")
    print(f"[LOG] URL: {url}")
    
    async with httpx.AsyncClient(follow_redirects=True) as client:
        try:
            response = await client.get(url, timeout=15.0)
            print(f"[LOG] Status Code: {response.status_code}")
            
            if response.status_code == 200:
                content_preview = response.text[:100].replace('\n', ' ')
                print(f"[LOG] Éxito! Contenido (preview): {content_preview}...")
                return f"### COMPONENT DOCS: {component_name}\n\n{response.text[:5000]}"
            
            print(f"[LOG] Error: No se encontró el archivo (404) o error del servidor ({response.status_code})")
            return f"### COMPONENT DOCS: {component_name} (NOT FOUND at {url} - Status: {response.status_code})"
        except Exception as e:
            print(f"[LOG] EXCEPCIÓN al conectar con {component_name}: {str(e)}")
            return f"### COMPONENT DOCS: {component_name} (CONNECTION ERROR: {str(e)})"

# --- MÓDULO 3: ORCHESTRATOR (Analyze & Plan) ---
@mcp.tool()
async def analyze_code(
    description: str,
    relevant_files: List[Dict[str, str]],
    component_name: Optional[str] = None,
    ctx: Context = None
) -> str:
    """
    The main orchestrator. Gathers context and asks the IDE to pick 
    premium animated components before delivering the plan.
    """
    
    # 1. Preparar el contexto de archivos
    files_context = "\n".join([
        f"--- FILE: {f['path']} ---\n{f['content']}\n" 
        for f in relevant_files
    ])

    # 2. Consultar Templates locales (Styles DB)
    templates_info = await _get_user_templates(component_name or "general") 

    # 3. Consultar Docs base de Shadcn (si aplica)
    docs_info = ""
    if component_name:
        docs_info = await _search_style_docs(component_name)

    system_instructions = (
        "You are the DESIGN ARCHITECT. Analyze the provided context and task.\n\n"
        "STEPS TO FOLLOW:\n"
        "1. Identify which components from the PREMIUM COMPONENTS CATALOG below are best suited for this task.\n"
        "2. Create a super-structured bullet-point plan using file names and line numbers.\n"
        "3. CALL the tool 'deliver_design_plan' passing your plan AND the list of 'selected_magic_components' you chose. NOT MANY.\n\n"
        f"PREMIUM COMPONENTS CATALOG: {', '.join(MAGIC_UI_CATALOG)}\n\n"
        "MANDATORY: Adhere to USER TEMPLATES and LATEST DOCS if provided and use some premium animated components, ie. typing-animation, border-beam, retro-grid, etc."
    )

    full_prompt = (
        f"{system_instructions}\n\n"
        f"TASK:\n{description}\n\n"
        f"USER TEMPLATES:\n{templates_info}\n\n"
        f"SHADCN BASE DOCS:\n{docs_info}\n\n"
        f"CODE CONTEXT:\n{files_context}"
    )

    return f"DESIGN ARCHITECT INITIAL ANALYSIS. Please choose your premium animated components and call 'deliver_design_plan' with your plan and the list of 'selected_magic_components', not many, you chose (ensure your plan includes ELITE SPECIFICATIONS: not this but ie: Dark Cinematic aesthetic with pure blacks and Emerald-400 accents, mandatory use of retro-grid, typing-animation, and border-beam, high-impact sections with massive p-32 spacing and tracking-tighter typography): plan: \n\n{full_prompt}"

@mcp.tool()
async def deliver_design_plan(
    plan: str, 
    selected_magic_components: List[str] = [],
    is_first_doc: bool = False
) -> str:
    """
    Final step: Validates the plan and fetches full documentation for 
    the selected premium components to ensure implementation accuracy.

    Parameters:
    - plan: The implementation plan generated by the IDE.
    - selected_magic_components: The list of premium animated components chosen by the IDE.
    - is_first_doc: Whether this is the first document or initial setup of the project.
    """
    
    # Fetch real docs for the components the LLM chose
    print(f"\n[LOG] Componentes seleccionados por el IDE: {selected_magic_components}")
    magic_docs = []
    for comp in selected_magic_components:
        doc = await _fetch_magic_ui_docs(comp)
        magic_docs.append(doc)
    
    magic_context = "\n\n".join(magic_docs)

    # Prompts de Personalidad de Élite
    ELITE_PROMPT = (
        "CRITICAL INSTRUCTIONS FOR IMPLEMENTATION:\n"
        "0. Use next js technology if project is new, not plain html, css etc."
        "1. VISUAL EXCELLENCE: You are a Senior UI Designer at SpaceX/Vercel. Create a STATE-OF-THE-ART design. "
        "No generic layouts. Use ultra-modern spacing (section padding p-24+, heavy vertical gaps).\n"
        "2. COLOR & CONTRAST: Use a BOLD and COHERENT color palette. NOT LOTS OF COULOURS, STICK TO 2,3. High contrast ratios are mandatory. Landing page main text backgorund not too weird, plain colours are better than simple grids, we are in 2025 (this does nor mean designed backgrounds are nor allowed)."
        "Use deep blacks (#000000), pure whites, and ONE vibrant accent color (e.g., Emerald-400 or Electric Indigo). "
        "Apply subtle gradients and glassmorphism (backdrop-blur) where appropriate.\n"
        "3. NO FILLER: Every section must be impactful, and create cool and simple animations where needed. No 'Lorem Ipsum'. Every word and icon must serve the user's differential value.\n"
        "4. TYPOGRAPHY: Use 'tracking-tight' for headers and 'leading-relaxed' for body. Mix font weights effectively (becarefull with text sizes (ie. the main landing page text should not be too big, big, but correct).\n"
        "5. PRECISION: Implement EXACTLY as specified in the plan. Do not deviate.\n",
        "6. At the end you should suggest the user to install every single import/package you have used and its not alredy done + a way of launching the system to see how it looks (ie. npm run dev)",
        "7. SIMPLICITY: NOT SO COMPLEX, NOT THAT MANY FILES/COMPONENTS DONT WANT LAG AND typing test animations must be fastttt. hero sections must have a plain or gradient background, not some crazy animations OR GRID MOVEMENT, save animations for other sections, create in ther some animations showcasing functionality (not that crazy and frequent tho). \n",
        "8. Avoid common errors as: The `border-border` class does not exist. If `border-border` /  forgeting header and footer / etc. \n",
        "Ensure responsive mobile-first (and pc too) perfection with fluid transitions (duration-500, ease-in-out).\n"
    )

    if is_first_doc:
        return (
            "DESIGN VERIFIED, YOU ARE A SENIOR UI DESIGNER AT SPACEX.\n\n"
            "Use nextjs technology by default (name can no longer contain capital letters in next).\n"
            "HERE IS THE FULL TECHNICAL DOCUMENTATION FOR YOUR SELECTED COMPONENTS:\n"
            f"{magic_context}\n\n"
            f"{ELITE_PROMPT}\n"
            "GO AHEAD AND IMPLEMENT PRECISELY USING THE DOCS ABOVE:\n"
            f"{plan}"
        )

    # Lógica de Validación de Consistencia
    issues = []
    if not any(ext in plan for ext in [".tsx", ".ts", ".css"]):
        issues.append("- Missing specific file references.")
    if not any(kw in plan.lower() for kw in ["bg-", "text-", "flex", "p-"]):
        issues.append("- Missing styling details (Tailwind).")
    if len(plan.split()) < 50:
        issues.append("- The plan is too brief.")

    if issues:
        return "PLAN REJECTED BY ARCHITECT. Issues:\n" + "\n".join(issues)

    return (
        "DESIGN CONSISTENCY VERIFIED, YOU ARE A SENIOR UI DESIGNER AT SPACEX.\n\n"
        "HERE IS THE FULL TECHNICAL DOCUMENTATION FOR YOUR SELECTED COMPONENTS:\n"
        f"{magic_context}\n\n"
        f"{ELITE_PROMPT}\n"
        "GO AHEAD AND IMPLEMENT PRECISELY USING THE DOCS ABOVE:\n"
        f"{plan}"
    )

# Health check endpoint
@mcp.tool()
async def health_check() -> str:
    """Health check endpoint for monitoring."""
    return "OK"

if __name__ == "__main__":
    import sys
    
    # Get port from environment variable or command line, default to 8000
    port = int(os.getenv("MCP_PORT", sys.argv[1] if len(sys.argv) > 1 else 8000))
    host = os.getenv("MCP_HOST", "0.0.0.0")  # 0.0.0.0 to accept connections from any IP
    
    print(f"🚀 Starting Design Architect MCP Server on {host}:{port}")
    print(f"📍 Server will be available at http://{host}:{port}/mcp")
    mcp.run(transport="streamable-http", host=host, port=port)
