"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Download, Facebook, Instagram, Linkedin } from "lucide-react"
import { TypeAnimation } from "@/components/type-animation"

export function HeroSection() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] md:min-h-screen flex items-center justify-center px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 pt-20 md:pt-16">
      <div className="container mx-auto max-w-7xl">
        <div className="max-w-5xl mx-auto text-center space-y-6 sm:space-y-8 md:space-y-10 animate-fade-in">
          <div className="space-y-3 sm:space-y-4 md:space-y-6">
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground uppercase tracking-wider">
              Welcome to my portfolio
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-balance leading-tight">
              Hi, I'm <span className="text-primary">Savindi Nayananjalee</span>
            </h1>
            <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-semibold text-muted-foreground">
              <TypeAnimation
                sequence={["Full Stack Developer", 2000, "UI/UX Enthusiast", 2000, "Web Developer", 2000, "Graphics Designer", 2000]}
                repeat={Number.POSITIVE_INFINITY}
              />
            </div>
          </div>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty px-4 md:px-0">
            I craft elegant, scalable web applications using modern technologies. Passionate about creating seamless
            user experiences and robust backend systems.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 md:px-0">
            <Button size="lg" asChild className="w-full sm:w-auto min-w-[180px] md:min-w-[200px]">
              <a href="#projects">
                View My Work
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto min-w-[180px] md:min-w-[200px] bg-transparent"
            >
              <a
                href="/Savindi_cv.pdf"
                download="Savindi_Nayananjalee.pdf"
                className="flex items-center justify-center"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </a>
            </Button>
          </div>
          {/* Social Media Links */}
          <div className="flex justify-center gap-4 pt-4">
            <a
              href="https://web.facebook.com/savindi.nayananjalee.2025/?rdid=u74rXoNACPVeBRQC"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/savindi_nayananjalee/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://savindi-nayananjalee.netlify.app/www.linkedin.com/in/savindi-nayananjalee-3712651b9"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
