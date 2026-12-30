"use client"

import React, { useState, useEffect } from "react"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className="pointer-events-none fixed top-0 left-0 z-50 flex w-full justify-center px-4 sm:top-6 sm:px-6 lg:px-8">
      <nav
        aria-label="Navigasi utama"
        className={`pointer-events-auto poppins-extrabold flex w-full items-center justify-between rounded-2xl transition-all duration-300 ease-in-out ${
          isScrolled
            ? "max-w-2xl bg-zinc-900/90 px-5 py-2.5 text-white dark:text-white shadow-xl backdrop-blur-md dark:bg-white/90 dark:text-zinc-900 xl:max-w-4xl"
            : "max-w-4xl bg-zinc-900 px-6 py-3.5 text-white shadow-lg dark:text-zinc-900 dark:bg-white xl:max-w-6xl 2xl:max-w-7xl 2xl:px-8 2xl:py-4"
        }`}
      >
        <ul className="flex w-full items-center justify-around gap-2 sm:justify-evenly sm:gap-4">
          <li>
            <a
              href="#"
              className="inline-block rounded-full px-3.5 py-2 text-base font-bold transition-colors duration-200 hover:bg-white/15 dark:hover:bg-black/10 sm:px-4 sm:text-lg lg:text-xl 2xl:text-2xl"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#slot-iklan"
              className="inline-block rounded-full px-3.5 py-2 text-base font-bold transition-colors duration-200 hover:bg-white/15 dark:hover:bg-black/10 sm:px-4 sm:text-lg lg:text-xl 2xl:text-2xl"
            >
              Slot Iklan
            </a>
          </li>
          <li>
            <a
              href="#tarif"
              className="inline-block rounded-full px-3.5 py-2 text-base font-bold transition-colors duration-200 hover:bg-white/15 dark:hover:bg-black/10 sm:px-4 sm:text-lg lg:text-xl 2xl:text-2xl"
            >
              Tarif
            </a>
          </li>
          <li className="flex items-center">
            <AnimatedThemeToggler className="cursor-pointer rounded-full bg-white/10 p-2.5 transition-colors hover:bg-white/20 dark:bg-black/10 dark:hover:bg-black/15 sm:p-3" />
          </li>
        </ul>
      </nav>
    </header>
  )
}

export default Navbar