"use client"
import React from 'react'

import {useState, useEffect } from 'react'
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import { style } from 'motion/react-client'


const navbar = () => {
  const [isScroled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20){
        setIsScrolled(true)
      }
      else{
        setIsScrolled(false)
      }
    }                       
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  })
  return (
    <div className='flex justify-center items-center'>
      <header className='w-full max-w-5xl h-25 fixed top-7 left-37 flex justify-center items-center z-150'>
      <nav className={`p-10 poppins-extrabold bg-zinc-900 rounded-xl backdrop-blur-md w-full shadow-lg transition-all duration-500 ease-in-out ${
        isScroled
        ? 'w-[30%] md:w-[80%] fixed text-white dark:text-black left-0 md:relative top-4 rounded-2xl py-5 px-8 bg-white md:bg-white/10 bg-black border-none mt-4'
        : 'w-[100%] md:w-full top-0 rounded-none py-5 px-10 text-white'}`}
      >
        <ul className='flex justify-evenly h-24 p-5 items-center'>
            <li className='font-bold text-2xl cursor-pointer hover:bg-white/20 hover:transition-all hover:duration-200 hover:ease-in-out hover:rounded-full hover:p-4  dark:hover:bg-black/40 hover:transition-all hover:duration-200 hover:ease-in-out hover:rounded-full hover:p-4'><a href="">Home</a></li>
            <li className='font-bold text-2xl cursor-pointer hover:bg-white/20 hover:transition-all hover:duration-200 hover:ease-in-out hover:rounded-full hover:p-4  dark:hover:bg-black/40 hover:transition-all hover:duration-200 hover:ease-in-out hover:rounded-full hover:p-4'><a href="">Slot Iklan</a></li>
            <li className='font-bold text-2xl cursor-pointer hover:bg-white/20 hover:transition-all hover:duration-200 hover:ease-in-out hover:rounded-full hover:p-4  dark:hover:bg-black/40 hover:transition-all hover:duration-200 hover:ease-in-out hover:rounded-full hover:p-4'><a href="">Tarif</a></li>
            <li className='font-bold text-2xl cursor-pointer'> <AnimatedThemeToggler className="z-200 p-5.5 cursor-pointer rounded-full bg-white/10" /></li>
        </ul>
      </nav>
      </header>
    </div>
  )
}

export default navbar
