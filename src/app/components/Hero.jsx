"use client"
import React from 'react'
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
    <div>
      {/* Light Mode Hero */}
      <section className="relative mt-20 h-screen w-full max-w-7xl overflow-hidden rounded-xl dark:hidden">
        <div className='flex justify-between absolute bottom-0 w-full p-5 mt-5'>
        <div className="max-w-md rounded-xl bg-black/35 p-4 backdrop-blur-xs md:left-10">
          <div className="text-3xl font-bold text-white md:text-4xl">
            <TypingAnimation loop>Grow Your Business</TypingAnimation>
          </div>
          <div className="poppins-light mt-3 space-y-3 text-base font-semibold text-white md:text-xl">
            <p>
              Berkembang lebih cepat dengan jaringan lebih luas hingga ke seluruh dunia.
            </p>
            <p>
              Komersialisasi digital membantu mempercepat penyebaran usaha dari pelosok hingga ke mancanegara.
            </p>
          </div>
        </div>
        <div className="">
            <HeroVideoDialog
            className="block dark:hidden z-200"
            animationStyle="from-center"
            videoSrc="https://www.example.com/dummy-video"
            thumbnailSrc="https://www.example.com/dummy-thumbnail.png"
            thumbnailAlt="Dummy Video Thumbnail"
            />
        </div>
        </div>

        <video
          src="/assets/car_drive.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute top-10 left-6 z-10 h-[220px] w-full max-w-xl overflow-hidden md:left-10">
          <VideoText src="/assets/cras.mp4">CARS</VideoText>
        </div>

      </section>

      {/* Dark Mode Hero */}
      <section className="relative mt-20 hidden h-screen w-full max-w-7xl flex-col overflow-hidden rounded-xl dark:flex">
        <div className="absolute bottom-8 left-6 z-20 max-w-md rounded-xl bg-black/60 p-4 backdrop-blur-xs md:left-10">
          <div className="text-3xl font-bold text-white md:text-4xl">
            <TypingAnimation loop>Grow Your Business</TypingAnimation>
          </div>
          <div className="poppins-light mt-3 space-y-3 text-base font-semibold text-white md:text-xl">
            <p>
              Berkembang lebih cepat dengan jaringan lebih luas hingga ke seluruh dunia.
            </p>
            <p>
              Komersialisasi digital membantu mempercepat penyebaran usaha dari pelosok hingga ke mancanegara.
            </p>
          </div>
        </div>

        <video
          src="/assets/phone.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />

        <div className="pointer-events-none absolute top-10 left-6 z-10 h-[220px] w-full max-w-xl overflow-hidden md:left-10">
          <VideoText src="/assets/walppaper.mp4">PHONE</VideoText>
        </div>

        <div className="pointer-events-none absolute top-1/2 right-6 z-10 -translate-y-1/2 md:right-12">
          <Android
            className="h-auto w-[240px] max-w-full drop-shadow-xl md:w-[260px]"
            src="/assets/ICE_BEAR.png"
            role="img"
            aria-label="Android lock screen at 9:41 with a desert highway wallpaper"
          >
            <div
              aria-hidden="true"
              className="flex size-full flex-col items-center bg-linear-to-b from-white/25 via-transparent to-black/50 text-neutral-900"
            >
              <div className="flex h-11 w-full items-center gap-1 px-7">
                <span className="mr-auto text-sm font-medium">Magic</span>
                <Wifi className="size-4" />
                <Signal className="size-4" />
                <BatteryFull className="size-5" />
              </div>
              <LockKeyhole className="mt-5 size-5" />
              <div className="mt-10 flex items-center gap-2 text-lg font-medium">
                Tue, May 20 <Sun className="ml-1 size-5" /> 73°
              </div>
              <div className="pr-2 text-[124px] leading-none font-medium tracking-[-0.075em] tabular-nums">
                9:41
              </div>
              <Fingerprint className="mt-auto size-12 text-white" strokeWidth={1.5} />
              <div className="mt-16 flex w-full justify-between px-6 text-white">
                <Flashlight className="size-12 rounded-full bg-white/20 p-3" />
                <Camera className="size-12 rounded-full bg-white/20 p-3" />
              </div>
              <div className="mt-5 mb-3 h-1 w-28 rounded-full bg-white" />
            </div>
          </Android>
        </div>
      </section>
    </div>
  )
}

export default Hero
