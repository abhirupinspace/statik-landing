"use client"

import { ExternalLink, Layers, Lock, TrendingUp } from "lucide-react"

export default function U2UPage() {
  const features = [
    {
      icon: Layers,
      title: "EVM Compatible",
      description: "Seamless integration with Ethereum ecosystem",
    },
    {
      icon: Lock,
      title: "Secure & Fast",
      description: "High throughput with enterprise-grade security",
    },
    {
      icon: TrendingUp,
      title: "Scalable",
      description: "Built to handle massive DePIN networks",
    },
  ]

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden py-20">
      <div className="max-w-6xl mx-auto space-y-20 flex flex-col items-center">
        <div className="text-center space-y-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 backdrop-blur-sm">
            <span className="text-emerald-400 font-light text-sm tracking-wide">Powered by U2U Network</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white leading-tight tracking-tight">
            Built on U2U Network
          </h2>

          <p className="text-lg text-gray-400 font-light leading-relaxed">
            U2U Network is a high-performance EVM-compatible blockchain designed for DePIN applications.
            Experience lightning-fast transactions and unparalleled security.
          </p>

          <a
            href="https://u2u.xyz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border border-emerald-400/40 bg-emerald-400/10 text-emerald-400 hover:border-emerald-400 hover:bg-emerald-400/20 transition-all duration-300 font-light text-sm tracking-wide backdrop-blur-sm"
          >
            Visit U2U Network
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6 w-full">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm hover:border-emerald-400/30 hover:from-emerald-400/5 transition-all duration-500"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-400/10 flex items-center justify-center group-hover:bg-emerald-400/20 transition-colors duration-300">
                  <feature.icon className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-xl font-light text-white">{feature.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
