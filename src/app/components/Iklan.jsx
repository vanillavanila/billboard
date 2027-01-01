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
  { src: "/assets/cars_1.jpg", 
    alt: "cars_1", 
    wide: true, 
    title: "Audi R8 V10",
    description: "Supercar bermesin tengah (mid-engine) dari Jerman yang terkenal dengan mesin V10 5.2L naturally aspirated.",
    price: "Rp 4,5 Miliar – Rp 8,5 Miliar", 
  },
  { src: "/assets/cars_2.jpg", 
    alt: "cars_2", 
    wide: true, 
    title: "BMW 2 Series Coupe (F22)",
    description: "Mobil sport compact coupe 2 pintu asal Jerman yang lincah dengan penggerak roda belakang (RWD)",
    price: "Rp 450 Juta – Rp 900", 
  },
  { src: "/assets/cars_3.jpg", 
    alt: "cars_3", 
    wide: false, 
    title: "Maserati GranCabrio",
    description: "Mengusung mesin V8 hasil kolaborasi dengan Ferrari",
    price: "Rp 1,8 Miliar – Rp 3,5 Miliar", 
  },
]

const DARK_SLIDES = [
  { src: "/assets/smartphone.jpg", 
    alt: "smartphone", 
    wide: true,
    title: "Samsung Galaxy S27 Pro",
    description: "Model lini flagship Samsung Galaxy S27 yang dalam materi/bocoran spesifikasi disebut mengusung layar AMOLED 6,6 inci 120Hz, chipset Samsung Exynos 2700 (2nm), konfigurasi kamera belakang beresolusi tinggi (200MP + 50MP + 12MP), serta baterai sekitar 5.200 mAh.",
    price: "Rp 20 juta – Rp 22 juta", 
   },
  { src: "/assets/phone.jpg", 
    alt: "phone", 
    wide: true,
    title: "Lava Blaze 3 5G",
    description: "Smartphone 5G kelas terjangkau dari produsen Lava yang tampil dengan desain bagian belakang kaca serta cincin lampu Vibe Light di modul kameranya. Dibekali layar IPS LCD 6,56 inci 90Hz, chipset MediaTek Dimensity 6300, RAM 6 GB / memori internal 128 GB, kamera utama 50 MP, serta baterai 5.000 mAh dengan pengisian 18W.",
    price: "Rp 1,8 juta – Rp 2,2 juta", 
   },
  { src: "/assets/iphone.jpg", 
    alt: "iphone", 
    wide: false,
    title: "Apple iPhone Duo",
    description: "Smartphone layar lipat (foldable) dari Apple dengan layar bagian dalam OLED sekitar 7,6 inci dan layar luar sekitar 5,4 inci, ditenagai chip A20 Pro, RAM 12 GB, kamera ganda belakang 48 MP, serta dukungan konektivitas modern seperti Wi-Fi 7 dan eSIM.",
    price: "Rp 46.999.000 juta", 
   },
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
        stopOnMouseEnter: true,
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
                className={`embla__slide group relative cursor-pointer h-64 shrink-0 overflow-hidden rounded-2xl sm:h-80 lg:h-96 xl:h-[440px] 2xl:h-[500px] ${
                  item.wide
                    ? "w-[85%] max-w-3xl xl:max-w-4xl 2xl:max-w-5xl"
                    : "w-64 sm:w-80 lg:w-96 xl:w-[440px] 2xl:w-[500px]"
                }`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-6">
                  <div className="flex flex-col justify-center items-center translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                    <h3 className="text-lg font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-200 sm:text-sm text-center">
                      {item.description}
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {item.price}
                    </span>
                  </div>
                </div>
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