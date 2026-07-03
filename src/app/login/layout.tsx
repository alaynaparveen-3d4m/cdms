import type { Metadata } from "next"
import LoginPage from "./page"

export const metadata: Metadata = {
  title: "Login - Annamacharya University",
  description: "Sign in to the Annamacharya University portal to access your academic dashboard.",
  icons: {
    icon: "/logo.svg",
  },
}

export default function Layout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
