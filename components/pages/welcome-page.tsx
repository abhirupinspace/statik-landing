"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function WelcomePage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center space-y-16 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 rounded-full border border-emerald-400/30 bg-emerald-400/10 backdrop-blur-sm">
          <span className="text-emerald-400 font-light text-sm tracking-wide">
            Powered by U2U Network
          </span>
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-[1.15] tracking-tight text-balance max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
          Monitor your network uptime and get paid for it.
        </h1>
        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <Link href={"https://app.statikuptime.xyz"}>
            <button className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-white/20 text-white hover:border-emerald-400/60 hover:bg-emerald-400/10 hover:text-emerald-400 transition-all duration-300 font-light text-sm tracking-wide backdrop-blur-sm hover:scale-105 hover:shadow-[0_0_30px_rgba(52,211,153,0.3)]">
              Try Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </Link>
          <Link href={"https://validator.statikuptime.xyz/"}>
            <button className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-white/20 text-white hover:border-emerald-400/60 hover:bg-emerald-400/10 hover:text-emerald-400 transition-all duration-300 font-light text-sm tracking-wide backdrop-blur-sm hover:scale-105 hover:shadow-[0_0_30px_rgba(52,211,153,0.3)]">
              Validator
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
