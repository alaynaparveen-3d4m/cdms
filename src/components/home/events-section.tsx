"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Bell, Zap, Users, Award, Briefcase } from "lucide-react"

export function EventsSection() {
  const events = [
    {
      id: 1,
      title: "Technical Symposium 2024",
      type: "event",
      date: "Coming Soon",
      icon: Zap,
      color: "from-yellow-400 to-yellow-500",
      description: "Annual technical fest showcasing innovation and creativity",
    },
    {
      id: 2,
      title: "Faculty Recruitment Drive",
      type: "notice",
      date: "This Month",
      icon: Briefcase,
      color: "from-blue-400 to-blue-500",
      description: "Join our institution as a faculty member",
    },
    {
      id: 3,
      title: "Placement Season",
      type: "event",
      date: "Next Quarter",
      icon: Award,
      color: "from-green-400 to-green-500",
      description: "Career opportunities with top companies",
    },
    {
      id: 4,
      title: "Student Conference 2024",
      type: "event",
      date: "Next Month",
      icon: Users,
      color: "from-purple-400 to-purple-500",
      description: "International student research conference",
    },
    {
      id: 5,
      title: "Workshop on AI & ML",
      type: "workshop",
      date: "Upcoming",
      icon: Zap,
      color: "from-orange-400 to-orange-500",
      description: "Learn latest trends in artificial intelligence",
    },
    {
      id: 6,
      title: "Seminar on Industry 4.0",
      type: "seminar",
      date: "This Week",
      icon: Bell,
      color: "from-red-400 to-red-500",
      description: "Insights from industry leaders and experts",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "event":
        return "bg-blue-100 text-blue-700"
      case "notice":
        return "bg-red-100 text-red-700"
      case "workshop":
        return "bg-purple-100 text-purple-700"
      case "seminar":
        return "bg-green-100 text-green-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <section id="events" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Events & Announcements
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest news, events, and announcements from our
            institution.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {events.map((event) => {
            const Icon = event.icon
            return (
              <motion.div
                key={event.id}
                variants={itemVariants}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden border border-gray-100 group"
                whileHover={{ y: -5 }}
              >
                {/* Icon Header */}
                <div className={`bg-gradient-to-r ${event.color} p-6 text-white`}>
                  <Icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {event.title}
                    </h3>
                    <Badge className={getTypeColor(event.type)}>
                      {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                    </Badge>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <Calendar className="w-4 h-4" />
                    {event.date}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-gray-300"
                  >
                    Learn More
                  </Button>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
