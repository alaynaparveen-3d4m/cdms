"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Code2, Cpu, Zap, Wrench, Building2 } from "lucide-react"

export function DepartmentsSection() {
  const departments = [
    {
      id: 1,
      name: "Computer Science Engineering",
      code: "CSE",
      description:
        "Exploring algorithms, software development, and cutting-edge technology.",
      icon: Code2,
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 2,
      name: "Electronics & Communication Engineering",
      code: "ECE",
      description:
        "Designing communication systems and electronic circuits for the future.",
      icon: Cpu,
      color: "from-purple-500 to-purple-600",
    },
    {
      id: 3,
      name: "Electrical & Electronics Engineering",
      code: "EEE",
      description:
        "Mastering power systems and electrical technology for sustainable solutions.",
      icon: Zap,
      color: "from-yellow-500 to-yellow-600",
    },
    {
      id: 4,
      name: "Mechanical Engineering",
      code: "ME",
      description:
        "Designing machines and systems that drive innovation and progress.",
      icon: Wrench,
      color: "from-orange-500 to-orange-600",
    },
    {
      id: 5,
      name: "Civil Engineering",
      code: "CE",
      description:
        "Building infrastructure and sustainable structures for tomorrow.",
      icon: Building2,
      color: "from-green-500 to-green-600",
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

  return (
    <section id="departments" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Departments
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our diverse range of departments offering world-class education
            and research opportunities.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {departments.map((dept) => {
            const Icon = dept.icon
            return (
              <motion.div
                key={dept.id}
                variants={itemVariants}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow border border-gray-100"
                whileHover={{ y: -10 }}
              >
                {/* Header with Icon */}
                <div className={`bg-gradient-to-r ${dept.color} p-6 text-white`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold">{dept.name}</h3>
                      <p className="text-sm opacity-90 mt-1">Department Code: {dept.code}</p>
                    </div>
                    <Icon className="w-10 h-10 opacity-90" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {dept.description}
                  </p>

                  {/* Quick Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">50+</p>
                      <p className="text-xs text-gray-500">Faculty</p>
                    </div>
                    <div className="text-center border-l border-r border-gray-200">
                      <p className="text-2xl font-bold text-gray-900">600</p>
                      <p className="text-xs text-gray-500">Students</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">5</p>
                      <p className="text-xs text-gray-500">Programs</p>
                    </div>
                  </div>

                  <Button
                    className={`w-full bg-gradient-to-r ${dept.color} text-white hover:shadow-lg`}
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 ml-2" />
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
