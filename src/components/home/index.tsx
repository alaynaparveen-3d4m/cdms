"use client"

import { Navbar } from "./navbar"
import { HeroSection } from "./hero-section"
import { AboutSection } from "./about-section"
import { DepartmentsSection } from "./departments-section"
import { CoursesSection } from "./courses-section"
import { FacultySection } from "./faculty-section"
import { EventsSection } from "./events-section"
import { ContactSection } from "./contact-section"
import { Footer } from "./footer"

export function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <DepartmentsSection />
      <CoursesSection />
      <FacultySection />
      <EventsSection />
      <ContactSection />
      <Footer />
    </div>
  )
}
