"use client"

import React, { useState } from "react"
import { Dither } from "@/components/ui/dither"
// import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { cn } from "@/lib/utils"
import {
  AnimatedSpan,
  Terminal,
  TypingAnimation,
} from "@/components/ui/terminal"

function Footer() {
  const [interactive, setInteractive] = useState(true)

  return (
    <footer className="flex w-full flex-col gap-6 rounded-xl bg-white p-4">
      <div className="relative dark:hidden isolate flex h-[400px] w-full items-center overflow-hidden rounded-xl border">
        <Dither pattern="moonrise" className="-z-10" />
        <div className="w-full max-w-2xl p-5 flex just mt-5 md:mt-20">
          <Terminal className="border-white text-white">
            <TypingAnimation className="text-white">
              pnpm dlx shadcn@latest init
            </TypingAnimation>
            <AnimatedSpan className="text-white">
              ✔ Preflight checks.
            </AnimatedSpan>
            <AnimatedSpan className="text-white">
              ✔ Validating Tailwind CSS.
            </AnimatedSpan>
            <TypingAnimation className="text-white">
              Success! Project initialization completed.
            </TypingAnimation>
          </Terminal>
        </div>
      </div>

      <div className="hidden dark:flex bg-background relative flex h-72 w-full items-end  overflow-hidden rounded-lg border p-4 select-none md:h-[400px] md:p-6">
        <Dither
          pattern="clouds"
          colors="var(--foreground)"
          dotSize={2}
          intensity={0.3}
          interactive={interactive}
        />
        <div className="w-full max-w-2xl p-5 flex just mt-5 md:mt-20">
         <Terminal className="border-black text-black">
            <TypingAnimation className="text-black">
              pnpm dlx shadcn@latest init
            </TypingAnimation>
            <AnimatedSpan className="text-black">
              ✔ Preflight checks.
            </AnimatedSpan>
            <AnimatedSpan className="text-black">
              ✔ Validating Tailwind CSS.
            </AnimatedSpan>
            <TypingAnimation className="text-black">
              Success! Project initialization completed.
            </TypingAnimation>
          </Terminal>
        </div>
        {/* <button
          type="button"
          aria-pressed={interactive}
          onClick={() => setInteractive((on) => !on)}
          className="bg-background/80 relative flex h-9 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium backdrop-blur transition-[scale] duration-150 ease-out active:scale-[0.96]"
        >
          <span
            className={cn(
              "size-2 rounded-full",
              interactive ? "bg-emerald-500" : "bg-muted-foreground/40"
            )}
          />
          Mouse interaction {interactive ? "on" : "off"}
        </button> */}
      </div>
    </footer>
  )
}

export default Footer