"use client"

import { motion } from "framer-motion"
import { Award, Target, Lightbulb } from "lucide-react"

export function AboutSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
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
    <section id="about" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About Our Institution
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Dedicated to excellence in education and innovation, our institution
            has been serving students for over two decades.
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12 border border-gray-100"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-gray-700 text-lg leading-relaxed">
            Our institution is committed to fostering academic excellence,
            promoting research and innovation, and developing responsible citizens
            who can contribute meaningfully to society. We strive to provide a
            comprehensive educational experience that equips students with
            knowledge, skills, and values necessary for success in their chosen
            fields.
          </p>
        </motion.div>

        {/* Vision and Mission Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Mission */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-shadow"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-r from-yellow-300 to-yellow-400 flex items-center justify-center">
                <Target className="w-8 h-8 text-blue-900" />
              </div>
              <h3 className="text-2xl font-bold">Our Mission</h3>
            </div>
            <p className="text-blue-100 leading-relaxed">
              To provide quality education that develops critical thinking,
              creativity, and professional competence. We aim to nurture students
              into responsible and innovative professionals who can contribute to
              the advancement of society and the nation.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-2xl p-8 text-white shadow-xl hover:shadow-2xl transition-shadow"
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-r from-yellow-300 to-yellow-400 flex items-center justify-center">
                <Lightbulb className="w-8 h-8 text-purple-900" />
              </div>
              <h3 className="text-2xl font-bold">Our Vision</h3>
            </div>
            <p className="text-purple-100 leading-relaxed">
              To be a leading institution recognized for academic excellence,
              research innovation, and social responsibility. We envision a
              campus where diverse learners thrive, and where education empowers
              individuals to shape a better future.
            </p>
          </motion.div>
        </motion.div>

        {/* Core Values */}
        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, staggerChildren: 0.1 }}
        >
          {[
            { title: "Excellence", description: "Striving for highest standards in all endeavors" },
            { title: "Integrity", description: "Maintaining honesty and ethical principles" },
            { title: "Innovation", description: "Fostering creativity and forward thinking" },
          ].map((value, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100"
              whileHover={{ y: -5 }}
            >
              <h4 className="text-xl font-bold text-blue-900 mb-2">{value.title}</h4>
              <p className="text-gray-600">{value.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
