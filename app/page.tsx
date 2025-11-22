"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import Services from "@/components/services"
import Testimonials from "@/components/testimonials"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function Home() {
  const [contactActive, setContactActive] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Navigation onContactClick={() => setContactActive(true)} />
      <Hero onContactClick={() => setContactActive(true)} />
      <Services />
      <Testimonials />
      <ContactForm initialActive={contactActive} />
      <Footer />
    </main>
  )
}
