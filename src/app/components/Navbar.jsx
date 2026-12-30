"use client"

import React, { useState, useEffect } from "react"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleButton = (
    <button
      type="button"
      onClick={() => setOpen((prev) => !prev)}
      className="pointer-events-auto cursor-pointer rounded-full bg-zinc-900/90 p-2.5 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-zinc-800 dark:bg-white/90 dark:text-zinc-900 dark:hover:bg-white sm:p-3 2xl:p-3.5 focus:outline-none"
      aria-label="Toggle Menu"
      aria-expanded={open}
    >
      <svg
        className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 2xl:h-9 2xl:w-9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d={
            open
              ? "M6 18L18 6M6 6l12 12"
              : "M4 6h16M4 12h16M4 18h16"
          }
        />
      </svg>
    </button>
  )

  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex w-full flex-col items-center gap-2.5 px-4 pb-3 sm:top-6 sm:bottom-auto sm:pb-0 sm:px-6 lg:px-8">
      <div
        className={`pointer-events-auto flex w-full dark:bg-white bg-zinc-900 rounded-full md:bg-transparent items-center justify-evenly md:justify-between transition-all duration-300 ${
          isScrolled
            ? "max-w-xl sm:max-w-2xl xl:max-w-4xl 2xl:max-w-5xl"
            : "max-w-2xl sm:max-w-4xl xl:max-w-6xl 2xl:max-w-7xl"
        }`}
      >
        {toggleButton}

        <div className="flex items-center">
          <AnimatedThemeToggler className="cursor-pointer rounded-full bg-zinc-900/90 p-2.5 text-white shadow-lg backdrop-blur-md transition-colors hover:bg-zinc-800 dark:bg-white/90 dark:text-zinc-900 dark:hover:bg-white sm:p-3 2xl:p-3.5" />
        </div>
      </div>

      {open && (
        <nav
          aria-label="Navigasi utama"
          className={`pointer-events-auto dark:bg-white poppins-extrabold flex w-full flex-col rounded-2xl transition-all duration-300 ease-in-out ${
            isScrolled
              ? "max-w-md bg-zinc-900/90 px-4 py-3 text-white shadow-xl backdrop-blur-md dark:bg-white/90 dark:text-zinc-900 sm:max-w-2xl sm:flex-row sm:items-center sm:px-5 sm:py-3.5 xl:max-w-4xl 2xl:max-w-5xl"
              : "max-w-2xl bg-zinc-900 px-5 py-4 text-white shadow-lg dark:bg-white dark:text-zinc-900 sm:max-w-4xl sm:flex-row sm:items-center sm:px-6 sm:py-4 xl:max-w-6xl 2xl:max-w-7xl 2xl:px-8 2xl:py-5"
          }`}
        >
          <ul className="flex w-full sm:h-screen flex-col items-start gap-2 sm:flex-col sm:items-cente sm:justify-evenly sm:gap-4">
            <li className="w-full sm:w-auto">
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="block rounded-full px-3.5 py-2 text-base font-bold transition-colors duration-200 hover:bg-white/15 dark:hover:bg-black/10 sm:inline-block sm:px-4 sm:text-6xl lg:text-6xl 2xl:px-5 2xl:py-2.5 2xl:text-3xl"
              >
                Home
              </a>
            </li>
            <li className="w-full sm:w-auto">
              <a
                href="#slot-iklan"
                onClick={() => setOpen(false)}
                className="block rounded-full px-3.5 py-2 text-base font-bold transition-colors duration-200 hover:bg-white/15 dark:hover:bg-black/10 sm:inline-block sm:px-4 sm:text-6xl lg:text-6xl 2xl:px-5 2xl:py-2.5 2xl:text-3xl"
              >
                Slot Iklan
              </a>
            </li>
            <li className="w-full sm:w-auto">
              <a
                href="#tarif"
                onClick={() => setOpen(false)}
                className="block rounded-full px-3.5 py-2 text-base font-bold transition-colors duration-200 hover:bg-white/15 dark:hover:bg-black/10 sm:inline-block sm:px-4 sm:text-6xl lg:text-6xl 2xl:px-5 2xl:py-2.5 2xl:text-3xl"
              >
                Tarif
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Navbar