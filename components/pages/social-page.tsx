"use client"

export default function SocialPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden py-20">
      <div className="max-w-4xl mx-auto space-y-16 flex flex-col items-center">
        <div className="text-center space-y-6">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight tracking-tight">
            Connect With Us
          </h2>
          <p className="text-lg text-gray-400 font-light leading-relaxed max-w-2xl">
            Follow us on X to stay updated with the latest developments
          </p>
        </div>

        <a
          href="https://x.com/StatikUptime"
          target="_blank"
          rel="noopener noreferrer"
          className="group max-w-md w-full p-10 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-blue-400/60 hover:bg-blue-400/5 transition-all duration-500"
        >
          <div className="flex items-center justify-center gap-6">
            <div className="w-16 h-16 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-400 font-light text-base">@StatikUptime</span>
            </div>
          </div>
        </a>
      </div>
    </section>
  )
}
