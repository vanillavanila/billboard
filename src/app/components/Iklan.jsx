"use client"

import { div } from "motion/react-client"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "@/components/ui/scroll-based-velocity"


function Iklan() {
      const [emblaRef, emblaApi] = useEmblaCarousel(
        { loop: true },
        [
          Autoplay({
            delay: 2000,
            stopOnInteraction: false,
          }),
        ]
      )
    
      const goToPrev = () => emblaApi?.scrollPrev()
      const goToNext = () => emblaApi?.scrollNext()
    return (
        <div>
        <div className="embla w-full max-w-7xl px-5">
        <div className="embla__viewport flex overflow-hidden rounded-xl dark:hidden" ref={emblaRef}>
          <div className="embla__container flex gap-4">
            <div className="embla__slide h-80 w-full max-w-4xl shrink-0 overflow-hidden rounded-xl">
              <img src="/assets/cars_1.jpg" alt="cars_1" className="h-full w-full object-cover object-center" />
            </div>
            <div className="embla__slide h-80 w-full max-w-4xl shrink-0 overflow-hidden rounded-xl">
              <img src="/assets/cars_2.jpg" alt="cars_2" className="h-full w-full object-cover object-center" />
            </div>
            <div className="embla__slide h-80 w-80 shrink-0 overflow-hidden rounded-xl">
              <img src="/assets/cars_3.jpg" alt="cars_3" className="h-full w-full object-cover object-center" />
            </div>
          </div>
        </div>

        <div className="embla__viewport hidden overflow-hidden rounded-xl dark:flex" ref={emblaRef}>
          <div className="embla__container flex gap-4">
            <div className="embla__slide h-80 w-full max-w-4xl shrink-0 overflow-hidden rounded-xl">
              <img src="/assets/smartphone.jpg" alt="smartphone" className="h-full w-full object-cover object-center" />
            </div>
            <div className="embla__slide h-80 w-full max-w-4xl shrink-0 overflow-hidden rounded-xl">
              <img src="/assets/phone.jpg" alt="phone" className="h-full w-full object-cover object-center" />
            </div>
            <div className="embla__slide h-80 w-80 shrink-0 overflow-hidden rounded-xl">
              <img src="/assets/iphone.jpg" alt="iphone" className="h-full w-full object-cover object-center" />
            </div>
          </div>
        </div>

        {/* Tombol navigasi carousel kalau mau diaktifkan */}
        {/* <div className="mt-4 flex gap-2">
          <button
            type="button"
            className="embla__prev cursor-pointer rounded bg-blue-600 px-3 py-2 text-white"
            onClick={goToPrev}
          >
            prev
          </button>
          <button
            type="button"
            className="embla__next cursor-pointer rounded bg-red-600 px-3 py-2 text-white"
            onClick={goToNext}
          >
            next
          </button>
        </div> */}

        <div className="w-full py-12 dark:hidden">
          <ScrollVelocityContainer className="text-4xl font-bold text-white/80 md:text-7xl">
            <ScrollVelocityRow baseVelocity={20} direction={1}>
              Get Your Cars
            </ScrollVelocityRow>
            <ScrollVelocityRow baseVelocity={20} direction={-1}>
              Get Your Cars
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
        </div>

        <div>
        <div className="hidden w-full flex-col py-12 dark:flex">
          <ScrollVelocityContainer className="text-4xl font-bold text-zinc-800 md:text-7xl">
            <ScrollVelocityRow baseVelocity={20} direction={1}>
              Get Your Phone
            </ScrollVelocityRow>
            <ScrollVelocityRow baseVelocity={20} direction={-1}>
              Get Your Phone
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
        </div>
        </div>
      </div>
        </div>
    )
}

export default Iklan