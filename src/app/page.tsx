"use client"

import React, { Suspense, useEffect } from "react"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/components/Footer"
import Hero from "@/app/components/Hero"
import Iklan from "@/app/components/Iklan"
export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center gap-20 overflow-x-hidden bg-zinc-900 dark:bg-white">
      <Navbar />
      <Hero />
      <Iklan />
      <Footer />
    </div>
  )
}