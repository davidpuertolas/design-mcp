const templates: Record<string, string> = {
  "button": "SpaceX Tech Button: <button class='px-5 py-2 bg-gradient-to-r from-gray-900 via-gray-800 to-black text-[#D0F6FF] font-semibold tracking-widest uppercase rounded-xl shadow-lg hover:bg-gradient-to-br from-WHATEVER_COOL_COLOUR-900 to-gray-900 hover:scale-110 active:scale-95 transition-all duration-400 border border-WHATEVER_COOL_COLOUR-400/40 backdrop-blur-sm'>",
  "card": "Orbital Command Card: <div class='group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-black via-gray-900 to-[#15181c] shadow-[0_2px_24px_8px_#00303f30,0_0_0_1px_#0898ffc0_inset] dark:border-[#24272B] border border-WHATEVER_COOL_COLOUR-700/10 hover:scale-105 transition-transform duration-400 ring-1 ring-WHATEVER_COOL_COLOUR-900/5 backdrop-blur-xl'>",
  "input": "Launchcode Input: <input class='w-full px-4 py-2 border border-WHATEVER_COOL_COLOUR-700/40 bg-black/80 text-WHATEVER_COOL_COLOUR-100 rounded-lg focus:ring-2 focus:ring-[#27D6F5] transition-all duration-300 outline-none font-mono tracking-tight shadow-inner placeholder:text-WHATEVER_COOL_COLOUR-300/40'>",
  "logo": "Create a futuristic svg logo, no text, only abstract geometric or trajectory motif, use #27D6F5 on black, stroke-width: 2 for high-tech aesthetic.",
  "hero": "Mission Control Hero: relative flex h-[540px] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-WHATEVER_COOL_COLOUR-900/20 bg-gradient-to-b from-black via-gray-900 to-[#12161b] p-16 tracking-widest shadow-[0_16px_56px_0_#00e6ff20] text-[#D0F6FF] text-4xl sm:text-6xl font-extrabold uppercase",
  "landing main text font": "inter, font bold, for hero section text and georgia bold italic for its one key word, and in another more appealing color (ie. globals.css: @import 'tailwindcss;' @theme { --font-sans: var(--font-inter); --font-serif: var(--font-georgia); })",
  "any page": "if you need to create some kind of page, call the tool 'analyze_code' with the respective params."
};

async function _get_user_templates(component_type: string): Promise<string> {
  const comp_key = component_type.toLowerCase().trim();
  
  if (comp_key in templates) {
    return `TEMPLATE FOUND for '${comp_key}':\n${templates[comp_key]}`;
  }
  
  const all_templates = Object.entries(templates)
    .map(([k, v]) => `- ${k.toUpperCase()}: ${v}`)
    .join('\n');
  
  return (
    `No specific template found for '${component_type}'. ` +
    `Here are all available USER TEMPLATES to maintain consistency:\n${all_templates}`
  );
}

export async function get_user_templates(component_type: string): Promise<string> {
  return await _get_user_templates(component_type);
}

