"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Book } from "lucide-react"

export function CoursesSection() {
  const courses = {
    ug: [
      { name: "B.Tech CSE", duration: "4 Years" },
      { name: "B.Tech ECE", duration: "4 Years" },
      { name: "B.Tech EEE", duration: "4 Years" },
      { name: "B.Tech Mechanical", duration: "4 Years" },
      { name: "B.Tech Civil", duration: "4 Years" },
    ],
    pg: [
      { name: "M.Tech", duration: "2 Years" },
      { name: "MBA", duration: "2 Years" },
      { name: "MCA", duration: "2 Years" },
    ],
  }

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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="courses" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Courses Offered
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive undergraduate and postgraduate programs designed to meet
            industry standards and global requirements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* UG Courses */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
                <Book className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Undergraduate Programs
              </h3>
            </div>

            <motion.div
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {courses.ug.map((course, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100 group cursor-pointer"
                  whileHover={{ x: 10 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                        {course.name}
                      </h4>
                      <p className="text-sm text-gray-500 mt-1">Duration</p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-700 border-0">
                      {course.duration}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* PG Courses */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-purple-600 flex items-center justify-center">
                <Book className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">
                Postgraduate Programs
              </h3>
            </div>

            <motion.div
              className="space-y-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              {courses.pg.map((course, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100 group cursor-pointer"
                  whileHover={{ x: 10 }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                        {course.name}
                      </h4>
                      <p className="text-sm text-gray-500 mt-1">Duration</p>
                    </div>
                    <Badge className="bg-purple-100 text-purple-700 border-0">
                      {course.duration}
                    </Badge>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
