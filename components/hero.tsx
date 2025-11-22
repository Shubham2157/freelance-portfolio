"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

interface HeroProps {
  onContactClick: () => void
}

export default function Hero({ onContactClick }: HeroProps) {
  return (
    <section id="home" className="pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-xs font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
                  🚀 Transforming Ideas Into Reality
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-balance text-foreground">
                Digital Excellence for Your Business
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                We deliver cutting-edge digital marketing strategies and scalable web applications that drive real
                results. From SEO to custom development, we're your partner in digital transformation.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={onContactClick}
                className="bg-primary hover:bg-primary/90 text-primary-foreground text-base h-12"
              >
                Start Your Project <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                variant="outline"
                className="text-base h-12 border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div>
                <p className="text-3xl font-bold text-primary">150+</p>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">95%</p>
                <p className="text-sm text-muted-foreground">Client Satisfaction</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-primary">10+</p>
                <p className="text-sm text-muted-foreground">Years Experience</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 md:h-full hidden md:flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-3xl"></div>
            <div className="relative z-10 text-center">
              <img
                src="/digital-marketing-web-development-modern-tech.jpg"
                alt="Digital Solutions"
                className="rounded-2xl shadow-2xl w-full max-w-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
