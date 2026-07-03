"use client"

import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Loader2, AlertCircle, Eye, EyeOff, ChevronLeft } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

type UserRole = "student" | "faculty" | "admin"

export default function LoginPage() {
  const router = useRouter()
  const [step, setStep] = useState<"role" | "login">("role")
  const [selectedRole, setSelectedRole] = useState<UserRole>("student")
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const roles = [
    {
      id: "student",
      label: "Student",
      description: "Access your academic dashboard and records",
      icon: "👨‍🎓",
    },
    {
      id: "faculty" as UserRole,
      label: "Faculty",
      description: "Manage courses and student performance",
      icon: "👨‍🏫",
    },
    {
      id: "admin" as UserRole,
      label: "Administrator",
      description: "Manage departments and system settings",
      icon: "⚙️",
    },
  ]

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role)
    setStep("login")
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const result = await signIn("credentials", {
        username,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError("Invalid username or password. Please try again.")
      } else if (result?.ok) {
        // Redirect based on role
        const roleRoutes: Record<UserRole, string> = {
          student: "/dashboard",
          faculty: "/dashboard",
          admin: "/dashboard",
        }
        router.push(roleRoutes[selectedRole])
      }
    } catch {
      setError("An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-0 right-0 w-96 h-96 bg-yellow-400 rounded-full opacity-10"
          animate={{
            x: [0, 20, -20, 0],
            y: [0, -20, 20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400 rounded-full opacity-10"
          animate={{
            x: [0, -20, 20, 0],
            y: [0, 20, -20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="w-full max-w-md relative z-10">
        <AnimatePresence mode="wait">
          {step === "role" ? (
            <motion.div
              key="role-selection"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Logo and Branding */}
              <div className="text-center mb-12">
                <motion.div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-yellow-400 to-yellow-500 shadow-2xl mb-6"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <GraduationCap className="w-9 h-9 text-blue-900" />
                </motion.div>
                <h1 className="text-4xl font-bold text-white mb-2">Annamacharya University</h1>
                <p className="text-blue-200">
                  Modern University Management Portal
                </p>
              </div>

              {/* Role Selection */}
              <div className="space-y-4 mb-8">
                <h2 className="text-center text-xl font-semibold text-white mb-6">
                  Select Your Role
                </h2>
                {roles.map((role) => (
                  <motion.button
                    key={role.id}
                    onClick={() => handleRoleSelect(role.id as UserRole)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      selectedRole === role.id
                        ? "border-yellow-400 bg-white/10 backdrop-blur-sm"
                        : "border-white/20 hover:border-white/40"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-3xl mt-1">{role.icon}</span>
                      <div>
                        <p className="font-semibold text-white">{role.label}</p>
                        <p className="text-sm text-blue-200">{role.description}</p>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Info Card */}
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 text-blue-200 text-sm">
                <p className="mb-2 font-semibold">Demo Credentials:</p>
                <p>• Student: john.doe / Student123</p>
                <p>• Faculty: dr.smith / Faculty123</p>
                <p>• Admin: Admin / Admin123</p>
              </div>

              {/* Back to Home Link */}
              <div className="mt-8 text-center">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-blue-200 hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back to Home
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="login-form"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Logo and Branding */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-r from-yellow-400 to-yellow-500 shadow-lg mb-4">
                  <GraduationCap className="w-8 h-8 text-blue-900" />
                </div>
                <h1 className="text-2xl font-bold text-white">Annamacharya University</h1>
              </div>

              {/* Login Card */}
              <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-2xl">
                    Welcome,{" "}
                    <span className="capitalize text-blue-600">
                      {selectedRole}
                    </span>
                  </CardTitle>
                  <CardDescription>
                    Sign in to access your dashboard
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm"
                      >
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>{error}</span>
                      </motion.div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="username" className="text-gray-700">
                        Username
                      </Label>
                      <Input
                        id="username"
                        type="text"
                        placeholder="Enter your username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        disabled={loading}
                        className="h-10 border-gray-300"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-gray-700">
                        Password
                      </Label>
                      <div className="relative">
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          disabled={loading}
                          className="h-10 border-gray-300 pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-gray-600">Remember me</span>
                      </label>
                      <a href="#" className="text-blue-600 hover:text-blue-700">
                        Forgot password?
                      </a>
                    </div>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full h-10 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Signing in...
                        </>
                      ) : (
                        "Sign In"
                      )}
                    </Button>
                  </form>

                  <div className="mt-6 pt-6 border-t">
                    <p className="text-center text-sm text-gray-600 mb-4">
                      Back to home or select different role?
                    </p>
                    <div className="space-y-2">
                      <Button
                        onClick={() => setStep("role")}
                        variant="outline"
                        className="w-full border-gray-300"
                      >
                        Change Role
                      </Button>
                      <Link href="/">
                        <Button
                          variant="ghost"
                          className="w-full text-blue-600 hover:text-blue-700"
                        >
                          Back to Home
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
