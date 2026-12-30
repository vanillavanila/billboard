"use client"

import React from "react"
import { VideoText } from "@/components/ui/video-text"
import { TypingAnimation } from "@/components/ui/typing-animation"
import { Android } from "@/components/ui/android"
import { HeroVideoDialog } from "@/components/ui/hero-video-dialog"
import {
  BatteryFull,
  Camera,
  Fingerprint,
  Flashlight,
  LockKeyhole,
  Signal,
  Sun,
  Wifi,
} from "lucide-react"

const Hero = () => {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 sm:pb-0 lg:px-8 xl:max-w-[1440px] 2xl:max-w-[1600px]">
      {/* Light Mode Hero */}
      <section className="relative mt-6 flex min-h-[560px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200/70 shadow-lg dark:hidden sm:mt-24 sm:block sm:h-[75vh] sm:max-h-[820px] lg:mt-28 xl:h-[80vh] xl:max-h-[920px]">
        <video
          src="/assets/car_drive.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none relative z-10 h-[120px] w-[85%] max-w-sm overflow-hidden pt-5 pl-4 sm:absolute sm:top-8 sm:left-8 sm:h-[180px] sm:w-auto sm:max-w-md sm:pt-0 sm:pl-0 lg:max-w-xl xl:h-[220px] xl:max-w-2xl">
          <VideoText src="/assets/cras.mp4">CARS</VideoText>
        </div>

        <div className="relative z-20 mt-auto flex flex-col justify-end gap-4 bg-gradient-to-t from-black/75 via-black/40 to-transparent p-4 sm:absolute sm:inset-x-0 sm:bottom-0 sm:mt-0 sm:p-6 lg:flex-row lg:items-end lg:justify-between lg:gap-6 lg:p-10">
          <div className="w-full max-w-md rounded-2xl bg-black/45 p-4 text-white backdrop-blur-md sm:p-5 lg:max-w-lg xl:max-w-xl xl:p-6">
            <div className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl xl:text-5xl">
              <TypingAnimation loop>Grow Your Business</TypingAnimation>
            </div>
            <div className="poppins-light mt-2.5 space-y-2 text-sm font-medium leading-relaxed sm:mt-3 sm:space-y-3 sm:text-base lg:text-lg xl:text-xl">
              <p>
                Berkembang lebih cepat dengan jaringan lebih luas hingga ke seluruh dunia.
              </p>
              <p>
                Komersialisasi digital membantu mempercepat penyebaran usaha dari pelosok hingga ke mancanegara.
              </p>
            </div>
          </div>

          <div className="w-full max-w-xs self-end sm:max-w-sm lg:w-80 xl:w-96 2xl:w-[460px]">
            <HeroVideoDialog
              className="block w-full overflow-hidden rounded-xl shadow-xl dark:hidden"
              animationStyle="from-center"
              videoSrc="/assets/project_charter.mp4"
              thumbnailSrc="/assets/thumbnail.jpeg"
              thumbnailAlt="project charter"
            />
          </div>
        </div>
      </section>

      {/* Dark Mode Hero */}
      <section className="relative mt-6 hidden min-h-[560px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800 shadow-xl dark:flex sm:mt-24 sm:h-[75vh] sm:max-h-[820px] lg:mt-28 xl:h-[80vh] xl:max-h-[920px]">
        <video
          src="/assets/phone.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="pointer-events-none relative z-10 h-[120px] w-[75%] max-w-xs overflow-hidden pt-5 pl-4 sm:absolute sm:top-8 sm:left-8 sm:h-[170px] sm:w-auto sm:max-w-sm sm:pt-0 sm:pl-0 lg:max-w-xl xl:h-[220px] xl:max-w-2xl">
          <VideoText src="/assets/walppaper.mp4">PHONE</VideoText>
        </div>

        <div className="pointer-events-none relative z-20 flex justify-end px-4 sm:absolute sm:top-1/2 sm:right-8 sm:block sm:-translate-y-1/2 sm:px-0 lg:right-12">
          <Android
            className="h-auto w-[140px] max-w-full drop-shadow-2xl sm:w-[210px] lg:w-[250px] xl:w-[290px]"
            src="/assets/ICE_BEAR.png"
            role="img"
            aria-label="Android lock screen at 9:41 with a desert highway wallpaper"
          >
            <div
              aria-hidden="true"
              className="flex size-full flex-col items-center bg-gradient-to-b from-white/25 via-transparent to-black/50 text-neutral-900"
            >
              <div className="flex h-9 w-full items-center gap-1 px-4 text-xs sm:h-11 sm:px-7 sm:text-sm">
                <span className="mr-auto font-medium">Magic</span>
                <Wifi className="size-3.5 sm:size-4" />
                <Signal className="size-3.5 sm:size-4" />
                <BatteryFull className="size-4 sm:size-5" />
              </div>
              <LockKeyhole className="mt-3 size-4 sm:mt-5 sm:size-5" />
              <div className="mt-5 flex items-center gap-1.5 text-xs font-medium sm:mt-10 sm:gap-2 sm:text-lg">
                Tue, May 20 <Sun className="ml-0.5 size-3.5 sm:ml-1 sm:size-5" /> 73°
              </div>
              <div className="pr-1 text-[56px] leading-none font-medium tracking-[-0.075em] tabular-nums sm:pr-2 sm:text-[96px] lg:text-[120px]">
                9:41
              </div>
              <Fingerprint className="mt-auto size-8 text-white sm:size-12" strokeWidth={1.5} />
              <div className="mt-6 flex w-full justify-between px-4 text-white sm:mt-14 sm:px-6">
                <Flashlight className="size-8 rounded-full bg-white/20 p-2 sm:size-12 sm:p-3" />
                <Camera className="size-8 rounded-full bg-white/20 p-2 sm:size-12 sm:p-3" />
              </div>
              <div className="mt-3 mb-2 h-1 w-20 rounded-full bg-white sm:mt-5 sm:mb-3 sm:w-28" />
            </div>
          </Android>
        </div>

        <div className="relative z-20 mx-4 mt-4 mb-4 max-w-md rounded-2xl bg-black/65 p-4 text-white backdrop-blur-md sm:absolute sm:bottom-8 sm:left-8 sm:mx-0 sm:mt-0 sm:mb-0 sm:p-5 lg:left-10 lg:max-w-lg xl:max-w-xl xl:p-6">
          <div className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl xl:text-5xl">
            <TypingAnimation loop>Grow Your Business</TypingAnimation>
          </div>
          <div className="poppins-light mt-2.5 space-y-2 text-sm font-medium leading-relaxed sm:mt-3 sm:space-y-3 sm:text-base lg:text-lg xl:text-xl">
            <p>
              Berkembang lebih cepat dengan jaringan lebih luas hingga ke seluruh dunia.
            </p>
            <p>
              Komersialisasi digital membantu mempercepat penyebaran usaha dari pelosok hingga ke mancanegara.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Hero