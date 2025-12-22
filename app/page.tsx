"use client"
import { useState } from "react"
import Header from "@/components/header"
import WelcomePage from "@/components/pages/welcome-page"
import AboutPage from "@/components/pages/about-page"
import SocialPage from "@/components/pages/social-page"
import CeloPage from "@/components/pages/celo-page"

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0)

  const pages = [
    { id: "welcome", label: "Welcome", component: WelcomePage },
    { id: "about", label: "About", component: AboutPage },
    { id: "social", label: "Social", component: SocialPage },
    { id: "celo", label: "Celo", component: CeloPage },
  ]

  const CurrentPage = pages[currentPage].component

  return (
    <main className="min-h-screen overflow-hidden relative">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover -z-10 opacity-40"
      >
        <source src="/bg.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70 -z-10" />
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} pages={pages} />
      <div className="transition-opacity duration-500">
        <CurrentPage />
      </div>
    </main>
  )
}
