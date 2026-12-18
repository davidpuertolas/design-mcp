'use client'

import { useState } from 'react'

export default function Home() {
  const [copied, setCopied] = useState(false)
  const installCommand = 'npx pikasso-mcp@latest'

  const copyToClipboard = () => {
    navigator.clipboard.writeText(installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <main className="min-h-screen bg-black text-[#D0F6FF] flex flex-col items-center relative overflow-x-hidden pb-20">
      
      {/* Abstract Art Elements (Pikasso Vibe - Refined) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Architectural Lines */}
        <svg className="absolute w-full h-full opacity-[0.15]">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" opacity="0.3"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Golden Ratio Circles */}
          <circle cx="80%" cy="20%" r="300" stroke="#FFD700" strokeWidth="0.5" fill="none" opacity="0.3" className="animate-spin-slow" style={{ animationDuration: '60s' }} />
          <circle cx="20%" cy="80%" r="200" stroke="white" strokeWidth="0.5" fill="none" opacity="0.2" className="animate-reverse-spin" style={{ animationDuration: '40s' }} />
          
          {/* Diagonal Cuts */}
          <line x1="0" y1="100%" x2="100%" y2="0" stroke="#FFD700" strokeWidth="0.5" opacity="0.2" />
        </svg>

        {/* Side Picasso Drips (Artistic Data Flow) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
          <path d="M 40 -100 Q 20 200 60 400 T 30 800" stroke="#FFD700" strokeWidth="1" fill="none" className="animate-drip" style={{ strokeDasharray: '1000', strokeDashoffset: '1000', animationDuration: '8s' }} />
          <path d="M 80 -200 Q 100 300 50 600 T 90 1000" stroke="#FFD700" strokeWidth="0.5" fill="none" className="animate-drip" style={{ strokeDasharray: '1200', strokeDashoffset: '1200', animationDuration: '12s', animationDelay: '2s' }} />
          
          <path d="M calc(100% - 40px) -100 Q calc(100% - 20px) 200 calc(100% - 60px) 400 T calc(100% - 30px) 800" stroke="#FFD700" strokeWidth="1" fill="none" className="animate-drip" style={{ strokeDasharray: '1000', strokeDashoffset: '1000', animationDuration: '9s', animationDelay: '1s' }} />
          <path d="M calc(100% - 80px) -200 Q calc(100% - 100px) 300 calc(100% - 50px) 600 T calc(100% - 90px) 1000" stroke="#FFD700" strokeWidth="0.5" fill="none" className="animate-drip" style={{ strokeDasharray: '1200', strokeDashoffset: '1200', animationDuration: '11s', animationDelay: '3s' }} />
        </svg>
      </div>

      <div className="container mx-auto max-w-4xl px-4 relative z-20 flex flex-col items-center pt-20">
        
        {/* Backed by Y Combinator Badge */}
        <div className="mb-6">
          <div className="group flex items-center gap-x-3 rounded-full border border-white/5 bg-white/[0.02] px-5 py-2 backdrop-blur-sm transition-all hover:border-[#FFD700]/40 hover:bg-white/[0.05]">
            <span className="text-xs font-light tracking-wider text-gray-500 uppercase">Almost Backed by</span>
            <div className="flex items-center gap-x-2">
              <div className="flex h-4 w-4 items-center justify-center rounded-[1px] bg-[#F26522]">
                <span className="font-sans text-[10px] font-bold text-white leading-none mt-[1px]">Y</span>
              </div>
              <span className="text-sm font-medium text-white/90 group-hover:text-[#FFD700] transition-colors">Combinator</span>
            </div>
          </div>
        </div>

        {/* Main Heading */}
        <div className="mb-16 text-center relative">
            {/* Decorative Line */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[1px] bg-gradient-to-r from-transparent via-[#FFD700]/20 to-transparent blur-sm"></div>
          
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter leading-tight relative z-10">
            <span className="block font-sans text-white">
              Become the
            </span>
            <span className="block font-serif italic text-[#FFD700] mix-blend-difference opacity-90 transform -rotate-1 origin-center inline-block">
              Artist
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p className="mx-auto mb-16 max-w-xl text-center text-lg font-light leading-relaxed text-white/60 sm:text-xl border-l border-[#FFD700]/20 pl-6 italic">
          "Every child is an artist. The problem is how to remain an artist once we grow up." <br/>
          <span className="text-sm not-italic mt-2 block opacity-50 font-sans tracking-widest uppercase">— Pablo Picasso</span>
        </p>

        {/* Installation Command */}
        <div className="mx-auto w-full max-w-2xl relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#FFD700] to-white rounded-lg blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center justify-between rounded-lg border border-white/10 bg-black/90 p-1 backdrop-blur-xl">
            <div className="flex-1 px-6 py-4 font-mono text-base text-gray-300 overflow-x-auto">
              <span className="text-[#FFD700] mr-2">❯</span> {installCommand}
            </div>
            <button
              onClick={copyToClipboard}
              className="mr-1 rounded-md border border-white/5 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-wider text-white transition-all hover:bg-white/10 hover:text-[#FFD700]"
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Use Cases Section */}
        <section className="relative w-full max-w-6xl mt-16 mb-20">
          <h2 className="text-center text-xs font-light tracking-[0.3em] uppercase text-gray-500 mb-12">
            Use Cases &darr;
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10 rounded-lg overflow-hidden">
            {[
              {
                title: 'System Enforcement',
                desc: 'Automatically maintain design consistency across thousands of files.',
                gradient: 'from-[#FFD700]/20 to-transparent'
              },
              {
                title: 'Turn Juniors into Seniors',
                desc: 'Turn every PR into a masterclass with real-time design guidance.',
                gradient: 'from-blue-500/20 to-transparent'
              },
              {
                title: 'Rapid Prototyping',
                desc: 'Go from abstract idea to production-ready components in seconds.',
                gradient: 'from-purple-500/20 to-transparent'
              },
              {
                title: 'Legacy Modernization',
                desc: 'Instantly upgrade outdated UIs to modern 2026 standards.',
                gradient: 'from-emerald-500/20 to-transparent'
              }
            ].map((item, i) => (
              <div key={i} className="group relative bg-black p-10 hover:bg-white/[0.02] transition-colors duration-500">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                <div className="relative z-10">
                  <h3 className="text-xl font-medium text-white mb-3 group-hover:text-[#FFD700] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed max-w-sm">
                    {item.desc}
                  </p>
                </div>
                {/* Minimal Arrow Icon */}
                <div className="absolute bottom-10 right-10 opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFD700" strokeWidth="1">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
      
      {/* Minimal Footer Signature */}
      <div className="absolute bottom-8 text-center w-full">
         <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">
          Architecting the future of UI
         </p>
      </div>

    </main>
  )
}
