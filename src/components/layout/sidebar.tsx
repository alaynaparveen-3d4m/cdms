"use client"

import { useSession } from "next-auth/react"
import { signOut } from "next-auth/react"
import { useAppStore, type PageName } from "@/store/app-store"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  LayoutDashboard,
  GraduationCap,
  Users,
  Building2,
  UserCog,
  Bell,
  FileText,
  BarChart3,
  LogOut,
  UserCircle,
  BookOpen,
  Calendar,
  Clipboard,
  Briefcase,
  CheckSquare,
  Upload,
  CalendarPlus,
  CalendarCheck,
  MapPin,
  AlertTriangle,
  Edit3,
  FilePlus,
  TrendingUp,
} from "lucide-react"

interface MenuItem {
  label: string
  page: PageName
  icon: React.ReactNode
  roles: string[]
}

const menuItems: MenuItem[] = [
  {
    label: "Dashboard",
    page: "dashboard",
    icon: <LayoutDashboard className="size-4" />,
    roles: ["admin", "faculty", "student"],
  },
  {
    label: "Students",
    page: "students",
    icon: <GraduationCap className="size-4" />,
    roles: ["admin", "faculty"],
  },
  {
    label: "Faculty",
    page: "faculty",
    icon: <Users className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Departments",
    page: "departments",
    icon: <Building2 className="size-4" />,
    roles: ["admin", "faculty"],
  },
  {
    label: "Users",
    page: "users",
    icon: <UserCog className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Notifications",
    page: "notifications",
    icon: <Bell className="size-4" />,
    roles: ["admin", "faculty", "student"],
  },
  {
    label: "CMS",
    page: "cms",
    icon: <FileText className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Reports",
    page: "reports",
    icon: <BarChart3 className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Attendance",
    page: "attendance",
    icon: <BookOpen className="size-4" />,
    roles: ["student"],
  },
  {
    label: "Results",
    page: "results",
    icon: <BarChart3 className="size-4" />,
    roles: ["student"],
  },
  {
    label: "Time Table",
    page: "timetable",
    icon: <Calendar className="size-4" />,
    roles: ["student"],
  },
  {
    label: "Assignments",
    page: "assignments",
    icon: <FileText className="size-4" />,
    roles: ["student"],
  },
  {
    label: "Study Materials",
    page: "study-materials",
    icon: <Clipboard className="size-4" />,
    roles: ["student"],
  },
  {
    label: "Events",
    page: "events",
    icon: <Bell className="size-4" />,
    roles: ["student", "faculty"],
  },
  {
    label: "Placements",
    page: "placements",
    icon: <Briefcase className="size-4" />,
    roles: ["student"],
  },
  {
    label: "Attendance Mgmt",
    page: "attendance-management",
    icon: <CheckSquare className="size-4" />,
    roles: ["faculty"],
  },
  {
    label: "Material Mgmt",
    page: "study-materials-management",
    icon: <Upload className="size-4" />,
    roles: ["faculty"],
  },
  {
    label: "Time Table Mgmt",
    page: "timetable-management",
    icon: <CalendarPlus className="size-4" />,
    roles: ["faculty"],
  },
  {
    label: "Leave Mgmt",
    page: "leave-management",
    icon: <CalendarCheck className="size-4" />,
    roles: ["faculty"],
  },
  {
    label: "Events Mgmt",
    page: "events-management",
    icon: <MapPin className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Notices Mgmt",
    page: "notices-management",
    icon: <AlertTriangle className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Marks Entry",
    page: "marks-entry",
    icon: <Edit3 className="size-4" />,
    roles: ["faculty"],
  },
  {
    label: "Assignment Mgmt",
    page: "assignments-management",
    icon: <FilePlus className="size-4" />,
    roles: ["faculty"],
  },
  {
    label: "Student Mgmt",
    page: "student-management",
    icon: <GraduationCap className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Faculty Mgmt",
    page: "faculty-management",
    icon: <Users className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Course Mgmt",
    page: "course-management",
    icon: <BookOpen className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Exam Mgmt",
    page: "examination-management",
    icon: <FileText className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Notifications Mgmt",
    page: "notifications-management",
    icon: <Bell className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Analytics",
    page: "analytics",
    icon: <TrendingUp className="size-4" />,
    roles: ["admin"],
  },
  {
    label: "Profile",
    page: "profile",
    icon: <UserCircle className="size-4" />,
    roles: ["admin", "faculty", "student"],
  },
]

export function AppSidebar() {
  const { data: session } = useSession()
  const { currentPage, setCurrentPage } = useAppStore()
  const { setOpenMobile } = useSidebar()

  const userRole = (session?.user as any)?.role || "student"
  const userName = session?.user?.name || "User"
  const portalLabel = userRole === "admin" ? "Admin Portal" : userRole === "faculty" ? "Faculty Portal" : "Student Portal"

  const filteredMenuItems = menuItems.filter((item) =>
    item.roles.includes(userRole)
  )

  const handleNavigation = (page: PageName) => {
    setCurrentPage(page)
    setOpenMobile(false)
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Sidebar variant="sidebar" collapsible="icon" className="border-r border-primary/20 bg-sidebar text-sidebar-foreground">
      <SidebarHeader className="p-3">
        <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary shrink-0">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <h2 className="text-sm font-bold text-primary-foreground">Annamacharya University</h2>
            <p className="text-[10px] text-primary-foreground/80 leading-tight">{portalLabel}</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarSeparator className="border-primary/20" />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-emerald-700/60 text-[11px] font-semibold uppercase tracking-wider">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredMenuItems.map((item) => (
                <SidebarMenuItem key={item.page}>
                  <SidebarMenuButton
                    isActive={currentPage === item.page}
                    onClick={() => handleNavigation(item.page)}
                    tooltip={item.label}
                    className={
                      currentPage === item.page
                        ? "bg-primary text-primary-foreground shadow-[0_0_0_1px_rgba(212,175,55,0.2)] font-medium"
                        : "text-sidebar-foreground/90 hover:text-primary-foreground hover:bg-white/10"
                    }
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        <div className="flex items-center gap-2 p-2 group-data-[collapsible=icon]:justify-center">
          <Avatar className="size-8 border border-primary/20">
            <AvatarFallback className="bg-primary/10 text-primary-foreground text-xs font-medium">
              {getInitials(userName)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
            <p className="text-sm font-medium truncate text-gray-900">{userName}</p>
            <p className="text-xs text-gray-500 capitalize">{userRole}</p>
          </div>
          <button
            onClick={() => signOut({ redirect: false })}
            className="group-data-[collapsible=icon]:hidden p-1.5 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Sign out"
          >
            <LogOut className="size-4" />
          </button>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Sign Out"
              onClick={() => signOut({ redirect: false })}
              className="text-gray-400 hover:text-red-600 hover:bg-red-50 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center"
            >
              <LogOut className="size-4" />
              <span className="group-data-[collapsible=icon]:hidden">Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
