"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"

export function HeroSection() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-24"
    >
      <div className="w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Heading */}
          <motion.h1
            className="text-3xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Hi, I'm{" "}
            <span className="text-primary bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Muhammad Shafique
            </span>
          </motion.h1>

          {/* Short tagline */}
          <motion.p
            className="text-base sm:text-xl lg:text-2xl text-muted-foreground mb-6 sm:mb-8 px-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            I'm Shafiq Bugti, a creative Front-End Developer passionate about
            building modern, responsive, and user-friendly websites.
          </motion.p>

          {/* Long description */}
          <motion.p
            className="text-sm sm:text-lg text-muted-foreground mb-8 sm:mb-12 max-w-2xl mx-auto px-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            I craft digital experiences using{" "}
            <strong>Next.js, React, TypeScript, and Tailwind CSS</strong>, with
            additional knowledge of Python and Agent SDKs. From sleek portfolios
            to professional business websites, I turn ideas into reality with
            clean code and elegant design.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button size="lg" className="text-base sm:text-lg px-6 sm:px-8 py-3" asChild>
              <a href="#projects">View My Work</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-base sm:text-lg px-6 sm:px-8 py-3 bg-transparent"
              asChild
            >
              <a href="#contact">Get In Touch</a>
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center space-x-4 sm:space-x-6 mb-12 sm:mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Button variant="ghost" size="icon" className="h-10 w-10 sm:h-12 sm:w-12" asChild>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10 sm:h-12 sm:w-12" asChild>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="h-10 w-10 sm:h-12 sm:w-12" asChild>
              <a href="mailto:shafiq@example.com">
                <Mail className="h-5 w-5 sm:h-6 sm:w-6" />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll Down Arrow */}
        <motion.div
          className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <ArrowDown className="h-5 w-5 sm:h-6 sm:w-6 text-muted-foreground" />
        </motion.div>
      </div>
    </section>
  )
}
