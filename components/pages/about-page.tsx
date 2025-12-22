"use client"

import { Shield, Zap, Globe, Award, Users } from "lucide-react"

export default function AboutPage() {
  const features = [
    {
      icon: Shield,
      title: "Decentralized Monitoring",
      description: "Built on Celo for transparent and secure uptime tracking",
    },
    {
      icon: Zap,
      title: "Real-time Analytics",
      description: "Get instant insights into your network performance and reliability",
    },
    {
      icon: Globe,
      title: "DePIN Economy",
      description: "Turn monitoring into rewards with our innovative incentive model",
    },
    {
      icon: Award,
      title: "Validator Rewards",
      description: "Earn tokens by validating network uptime and contributing to the ecosystem",
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Built by the community, for the community with open governance and participation",
    },
  ]

  return (
    <section className="h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="w-full max-w-6xl mx-auto flex flex-col justify-center gap-4">
        {/* Header */}
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white tracking-tight">
            About Statik
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-6 lg:grid-rows-3 gap-3 h-[70vh]">
          {/* Video - Large Card */}
          <div className="lg:col-span-4 lg:row-span-2 rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm hover:border-emerald-400/30 transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
            <iframe
              className="w-full h-full"
              src="https://www.loom.com/embed/f3c4f6e25aa14be8875a1862db615413"
              title="Statik Demo Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Feature Cards - Right Side */}
          {features.slice(0, 2).map((feature, index) => (
            <div
              key={index}
              className="lg:col-span-2 group p-5 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-emerald-400/30 hover:bg-emerald-400/5 transition-all duration-500 flex flex-col justify-center"
            >
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-400/10 flex items-center justify-center group-hover:bg-emerald-400/20 transition-all duration-300 group-hover:scale-110">
                  <feature.icon className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-base font-light text-white leading-tight">{feature.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed text-xs">{feature.description}</p>
              </div>
            </div>
          ))}

          {/* Feature Cards - Bottom Row */}
          {features.slice(2, 5).map((feature, index) => (
            <div
              key={index + 2}
              className="lg:col-span-2 group p-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-emerald-400/30 hover:bg-emerald-400/5 transition-all duration-500 flex flex-col justify-center"
            >
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-400/10 flex items-center justify-center group-hover:bg-emerald-400/20 transition-all duration-300 group-hover:scale-110">
                  <feature.icon className="w-4 h-4 text-emerald-400" />
                </div>
                <h3 className="text-sm font-light text-white leading-tight">{feature.title}</h3>
                <p className="text-gray-400 font-light leading-relaxed text-xs">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
