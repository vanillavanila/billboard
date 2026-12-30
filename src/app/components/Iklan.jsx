"use client"

import React, { useEffect, useState } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-based-velocity"

function useIsDarkMode() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const updateTheme = () => setIsDark(root.classList.contains("dark"))

    updateTheme()
    const observer = new MutationObserver(updateTheme)
    observer.observe(root, { attributes: true, attributeFilter: ["class"] })

    return () => observer.disconnect()
  }, [])

  return isDark
}

const LIGHT_SLIDES = [
  { src: "/assets/cars_1.jpg", alt: "cars_1", wide: true },
  { src: "/assets/cars_2.jpg", alt: "cars_2", wide: true },
  { src: "/assets/cars_3.jpg", alt: "cars_3", wide: false },
]

const DARK_SLIDES = [
  { src: "/assets/smartphone.jpg", alt: "smartphone", wide: true },
  { src: "/assets/phone.jpg", alt: "phone", wide: true },
  { src: "/assets/iphone.jpg", alt: "iphone", wide: false },
]

function Iklan() {
  const isDark = useIsDarkMode()
  const slides = isDark ? DARK_SLIDES : LIGHT_SLIDES
  const marqueeLabel = isDark ? "Get Your Phone" : "Get Your Cars"

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true },
    [
      Autoplay({
        delay: 2000,
        stopOnInteraction: false,
      }),
    ]
  )

  useEffect(() => {
    emblaApi?.reInit()
  }, [emblaApi, isDark])

  return (
    <section
      id="slot-iklan"
      className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]"
    >
      <div className="embla w-full">
        <div
          className="embla__viewport overflow-hidden rounded-2xl border border-zinc-200/70 shadow-md dark:border-zinc-800"
          ref={emblaRef}
        >
          <div className="embla__container flex gap-4 sm:gap-6">
            {slides.map((item) => (
              <div
                key={item.src}
                className={`embla__slide h-64 shrink-0 overflow-hidden rounded-2xl sm:h-80 lg:h-96 xl:h-[440px] 2xl:h-[500px] ${
                  item.wide
                    ? "w-[85%] max-w-3xl xl:max-w-4xl 2xl:max-w-5xl"
                    : "w-64 sm:w-80 lg:w-96 xl:w-[440px] 2xl:w-[500px]"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="w-full py-10 sm:py-12 xl:py-16">
          <ScrollVelocityContainer
            className={`text-3xl font-bold sm:text-5xl md:text-7xl xl:text-8xl ${
              isDark ? "text-zinc-200" : "text-zinc-800"
            }`}
          >
            <ScrollVelocityRow baseVelocity={20} direction={1} className="text-white/50 dark:hidden">
              {marqueeLabel}
            </ScrollVelocityRow>
            <ScrollVelocityRow baseVelocity={20} direction={-1} className="hidden dark:flex text-zinc-700">
              {marqueeLabel}
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
        </div>
      </div>
    </section>
  )
}

export default Iklan