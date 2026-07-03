"use client"

import { useSession } from "next-auth/react"
import { AppSidebar } from "@/components/layout/sidebar"
import { AppHeader } from "@/components/layout/header"
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { useAppStore } from "@/store/app-store"
import { DashboardPage } from "@/components/dashboard/dashboard-page"
import { StudentsPage } from "@/components/dashboard/students-page"
import { FacultyPage } from "@/components/dashboard/faculty-page"
import { DepartmentsPage } from "@/components/dashboard/departments-page"
import { UsersPage } from "@/components/dashboard/users-page"
import { NotificationsPage } from "@/components/dashboard/notifications-page"
import { CmsPage } from "@/components/dashboard/cms-page"
import { ReportsPage } from "@/components/dashboard/reports-page"
import { ProfilePage } from "@/components/dashboard/profile-page"
import {
  AttendancePage,
  ResultsPage,
  TimetablePage,
  AssignmentsPage,
  StudyMaterialsPage,
  EventsPage,
  PlacementsPage,
  AttendanceManagementPage,
  MarksEntryPage,
  AssignmentsManagementPage,
  StudyMaterialsManagementPage,
  TimetableManagementPage,
  LeaveManagementPage,
  EventsManagementPage,
  NoticesManagementPage,
  StudentManagementPage,
  FacultyManagementPage,
  CourseManagementPage,
  ExaminationManagementPage,
  NotificationsManagementPage,
  AnalyticsPage,
} from "@/components/dashboard/extended-dashboard-pages"

type Role = "admin" | "faculty" | "student"

const allowedPages: Record<Role, string[]> = {
  admin: [
    "dashboard",
    "students",
    "faculty",
    "departments",
    "users",
    "notifications",
    "cms",
    "reports",
    "profile",
    "notifications-management",
    "events-management",
    "notices-management",
    "student-management",
    "faculty-management",
    "course-management",
    "examination-management",
    "analytics",
  ],
  faculty: [
    "dashboard",
    "students",
    "departments",
    "notifications",
    "profile",
    "events",
    "attendance-management",
    "study-materials-management",
    "timetable-management",
    "leave-management",
    "marks-entry",
    "assignments-management",
  ],
  student: [
    "dashboard",
    "notifications",
    "profile",
    "attendance",
    "results",
    "timetable",
    "assignments",
    "study-materials",
    "events",
    "placements",
  ],
}

function isPageAllowed(role: Role | undefined, page: string) {
  if (!role) return false
  return allowedPages[role]?.includes(page)
}

function AccessDeniedPage() {
  return (
    <div className="p-6">
      <div className="mx-auto max-w-lg rounded-3xl border border-red-100 bg-red-50 p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">Access denied</p>
        <h2 className="mt-4 text-2xl font-semibold text-gray-900">You do not have permission to view this page.</h2>
        <p className="mt-2 text-sm text-gray-500">Return to your portal dashboard or contact your administrator for access.</p>
      </div>
    </div>
  )
}

function PageContent() {
  const { data: session, status } = useSession()
  const { currentPage } = useAppStore()

  if (status === "loading") {
    return (
      <div className="min-h-[320px] flex items-center justify-center p-6">
        <div className="animate-pulse rounded-2xl bg-slate-100 px-6 py-4 text-sm text-slate-500">Loading content...</div>
      </div>
    )
  }

  const role = (session?.user as any)?.role as Role | undefined

  if (!session || !isPageAllowed(role, currentPage)) {
    return <AccessDeniedPage />
  }

  switch (currentPage) {
    case "dashboard":
      return <DashboardPage />
    case "attendance":
      return <AttendancePage />
    case "results":
      return <ResultsPage />
    case "timetable":
      return <TimetablePage />
    case "assignments":
      return <AssignmentsPage />
    case "study-materials":
      return <StudyMaterialsPage />
    case "events":
      return <EventsPage />
    case "placements":
      return <PlacementsPage />
    case "attendance-management":
      return <AttendanceManagementPage />
    case "study-materials-management":
      return <StudyMaterialsManagementPage />
    case "timetable-management":
      return <TimetableManagementPage />
    case "leave-management":
      return <LeaveManagementPage />
    case "events-management":
      return <EventsManagementPage />
    case "notices-management":
      return <NoticesManagementPage />
    case "marks-entry":
      return <MarksEntryPage />
    case "assignments-management":
      return <AssignmentsManagementPage />
    case "student-management":
      return <StudentManagementPage />
    case "faculty-management":
      return <FacultyManagementPage />
    case "course-management":
      return <CourseManagementPage />
    case "examination-management":
      return <ExaminationManagementPage />
    case "notifications-management":
      return <NotificationsManagementPage />
    case "analytics":
      return <AnalyticsPage />
    case "students":
      return <StudentsPage />
    case "faculty":
      return <FacultyPage />
    case "departments":
      return <DepartmentsPage />
    case "users":
      return <UsersPage />
    case "notifications":
      return <NotificationsPage />
    case "cms":
      return <CmsPage />
    case "reports":
      return <ReportsPage />
    case "profile":
      return <ProfilePage />
    default:
      return <DashboardPage />
  }
}

export function AppLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <AppHeader />
        <main className="flex-1 overflow-auto">
          <PageContent />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
