"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

export function FacultySection() {
  const faculty = [
    {
      id: 1,
      name: "Dr. Ramesh Kumar",
      designation: "Professor & HOD",
      department: "Computer Science",
      initials: "RK",
    },
    {
      id: 2,
      name: "Prof. Priya Sharma",
      designation: "Associate Professor",
      department: "Electronics",
      initials: "PS",
    },
    {
      id: 3,
      name: "Dr. Arun Singh",
      designation: "Assistant Professor",
      department: "Electrical",
      initials: "AS",
    },
    {
      id: 4,
      name: "Dr. Anjali Patel",
      designation: "Professor",
      department: "Mechanical",
      initials: "AP",
    },
    {
      id: 5,
      name: "Prof. Rajesh Gupta",
      designation: "Associate Professor",
      department: "Civil",
      initials: "RG",
    },
    {
      id: 6,
      name: "Dr. Neha Verma",
      designation: "Assistant Professor",
      department: "Computer Science",
      initials: "NV",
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

  const getColor = (index: number) => {
    const colors = [
      "from-blue-500 to-blue-600",
      "from-purple-500 to-purple-600",
      "from-pink-500 to-pink-600",
      "from-green-500 to-green-600",
      "from-orange-500 to-orange-600",
      "from-red-500 to-red-600",
    ]
    return colors[index % colors.length]
  }

  return (
    <section id="faculty" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Distinguished Faculty
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our experienced and dedicated faculty members are committed to academic
            excellence and student mentorship.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {faculty.map((member, index) => (
            <motion.div
              key={member.id}
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow border border-gray-100"
              whileHover={{ y: -10 }}
            >
              {/* Header with Avatar */}
              <div className={`bg-gradient-to-r ${getColor(index)} p-8 text-white text-center`}>
                <Avatar className="w-24 h-24 mx-auto mb-4 border-4 border-white shadow-lg">
                  <AvatarImage
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${member.initials}`}
                  />
                  <AvatarFallback className={`bg-gradient-to-r ${getColor(index)}`}>
                    {member.initials}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-xl font-bold">{member.name}</h3>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <p className="text-gray-600 font-medium text-sm">{member.designation}</p>
                  <Badge className="mt-2 bg-gray-100 text-gray-700 border-0">
                    {member.department}
                  </Badge>
                </div>

                {/* Details */}
                <div className="space-y-2 mb-6 text-sm text-gray-500">
                  <p>• Ph.D. in Engineering</p>
                  <p>• 15+ years of experience</p>
                  <p>• Published researcher</p>
                </div>

                <Button
                  variant="outline"
                  className="w-full border-gray-300 hover:border-gray-400"
                >
                  View Profile
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
