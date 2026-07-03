"use client"

import { useEffect, useState, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { ChartContainer } from "@/components/ui/chart"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts"
import {
  Download,
  Calendar,
  CheckCircle,
  Clock3,
  Briefcase,
  FileText,
  File,
  Bell,
  Plus,
  ChevronDown,
  Pencil,
  Trash2,
  ArrowUpRight,
  TrendingUp,
  Users,
  GraduationCap,
  Building2,
  ShieldCheck,
} from "lucide-react"

const attendanceSummary = [
  { label: "Overall Attendance", value: "92%", description: "Present sessions" },
  { label: "Total Classes", value: "120", description: "Scheduled classes" },
  { label: "Last 30 Days", value: "89%", description: "Recent attendance" },
]

const attendanceSubjects = [
  { subject: "Mathematics", attended: 18, total: 20 },
  { subject: "Physics", attended: 16, total: 18 },
  { subject: "Chemistry", attended: 17, total: 19 },
  { subject: "Computer Science", attended: 20, total: 20 },
  { subject: "English", attended: 19, total: 20 },
]

const attendanceChart = attendanceSubjects.map((item) => ({
  subject: item.subject,
  percentage: Math.round((item.attended / item.total) * 100),
}))

const resultsData = [
  { subject: "Mathematics", marks: 88, max: 100, grade: "A" },
  { subject: "Physics", marks: 82, max: 100, grade: "A-" },
  { subject: "Chemistry", marks: 79, max: 100, grade: "B+" },
  { subject: "Computer Science", marks: 93, max: 100, grade: "A+" },
  { subject: "English", marks: 85, max: 100, grade: "A" },
]

const timetableSlots = [
  { day: "Monday", class: "08:30 - 10:00", course: "Mathematics" },
  { day: "Monday", class: "10:15 - 11:45", course: "Physics" },
  { day: "Tuesday", class: "08:30 - 10:00", course: "Computer Science" },
  { day: "Tuesday", class: "10:15 - 11:45", course: "Chemistry" },
  { day: "Wednesday", class: "08:30 - 10:00", course: "Engineering Drawing" },
  { day: "Wednesday", class: "10:15 - 11:45", course: "English" },
]

const assignmentsList = [
  { title: "Data Structures Assignment", subject: "Computer Science", due: "2026-07-02", status: "Pending" },
  { title: "Thermodynamics Homework", subject: "Physics", due: "2026-06-28", status: "Submitted" },
  { title: "Organic Chemistry Report", subject: "Chemistry", due: "2026-07-05", status: "Pending" },
]

const materialsList = [
  { title: "Calculus Notes", type: "PDF", subject: "Mathematics", size: "2.3 MB" },
  { title: "Physics Lecture Slides", type: "PPT", subject: "Physics", size: "4.8 MB" },
  { title: "Programming Lab Guide", type: "PDF", subject: "Computer Science", size: "3.1 MB" },
]

const eventCards = [
  { title: "Industry Talk: AI Trends", date: "2026-07-14", location: "Auditorium A", status: "Upcoming" },
  { title: "Campus Marathon", date: "2026-07-20", location: "Main Grounds", status: "Upcoming" },
  { title: "Cultural Fest", date: "2026-08-02", location: "Festival Plaza", status: "Upcoming" },
]

const placementCompanies = [
  { company: "Infotech Solutions", role: "Software Intern", package: "₹8.5 LPA", eligibility: "75%+ aggregate", driveDate: "2026-07-12" },
  { company: "Global Analytics", role: "Data Analyst", package: "₹7.2 LPA", eligibility: "70%+ aggregate", driveDate: "2026-07-18" },
  { company: "AeroDynamics", role: "Systems Engineer", package: "₹9.0 LPA", eligibility: "65%+ aggregate", driveDate: "2026-07-25" },
]

const colors = ["#10b981", "#0ea5e9", "#f59e0b", "#e11d48", "#8b5cf6"]

function getStatusBadge(status: string) {
  const mapping: Record<string, string> = {
    Pending: "bg-amber-50 text-amber-700 border-amber-200",
    Submitted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Completed: "bg-sky-50 text-sky-700 border-sky-200",
    Upcoming: "bg-cyan-50 text-cyan-700 border-cyan-200",
    Approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Rejected: "bg-red-50 text-red-700 border-red-200",
  }
  return mapping[status] || "bg-slate-50 text-slate-700 border-slate-200"
}

export function AttendancePage() {
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Attendance</h2>
        <p className="text-sm text-gray-500">Track attendance details across subjects and review your attendance percentage.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {attendanceSummary.map((item) => (
          <Card key={item.label} className="border-0 shadow-sm">
            <CardContent className="p-5">
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="text-3xl font-semibold text-gray-900 mt-3">{item.value}</p>
              <p className="text-xs text-gray-500 mt-2">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Subject-wise Attendance</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <ChartContainer
              id="attendance-subject-chart"
              className="h-72"
              config={{ percentage: { color: "#10b981" } }}
            >
              <ResponsiveContainer>
                <BarChart data={attendanceChart} margin={{ left: -16, right: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="subject" tick={{ fill: "#6b7280" }} />
                  <YAxis tick={{ fill: "#6b7280" }} />
                  <Tooltip />
                  <Bar dataKey="percentage" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Attendance Statistics</CardTitle>
            <CardDescription>Quick overview of your attendance distribution</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {attendanceSubjects.map((item) => {
              const percentage = Math.round((item.attended / item.total) * 100)
              return (
                <div key={item.subject} className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{item.subject}</span>
                    <span>{percentage}%</span>
                  </div>
                  <Progress value={percentage} className="h-2 rounded-full" />
                </div>
              )
            })}
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Attendance Records</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>Classes Attended</TableHead>
                <TableHead>Total Classes</TableHead>
                <TableHead>Percentage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendanceSubjects.map((item) => {
                const percentage = Math.round((item.attended / item.total) * 100)
                return (
                  <TableRow key={item.subject}>
                    <TableCell>{item.subject}</TableCell>
                    <TableCell>{item.attended}</TableCell>
                    <TableCell>{item.total}</TableCell>
                    <TableCell>{percentage}%</TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function ResultsPage() {
  const totalCredits = resultsData.length * 4
  const totalPoints = resultsData.reduce((sum, item) => sum + item.marks / item.max * 10 * 4, 0)
  const gpa = (totalPoints / totalCredits).toFixed(2)
  const cgpa = (8.4).toFixed(2)

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Results</h2>
        <p className="text-sm text-gray-500">Review your semester results, subject marks, and GPA metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-gray-500">Semester GPA</p>
            <p className="text-3xl font-semibold text-gray-900 mt-3">{gpa}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-gray-500">CGPA</p>
            <p className="text-3xl font-semibold text-gray-900 mt-3">{cgpa}</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm text-gray-500">Total Subjects</p>
            <p className="text-3xl font-semibold text-gray-900 mt-3">{resultsData.length}</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Subject Marks</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Subject</TableHead>
                <TableHead>Marks</TableHead>
                <TableHead>Maximum</TableHead>
                <TableHead>Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resultsData.map((row) => (
                <TableRow key={row.subject}>
                  <TableCell>{row.subject}</TableCell>
                  <TableCell>{row.marks}</TableCell>
                  <TableCell>{row.max}</TableCell>
                  <TableCell>
                    <Badge className={getStatusBadge(row.grade)}>{row.grade}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function TimetablePage() {
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Timetable</h2>
        <p className="text-sm text-gray-500">View your weekly class schedule and upcoming sessions.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Weekly Timetable</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table className="min-w-full">
              <TableHeader>
                <TableRow>
                  <TableHead>Day</TableHead>
                  <TableHead>Time Slot</TableHead>
                  <TableHead>Course</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {timetableSlots.map((slot) => (
                  <TableRow key={`${slot.day}-${slot.class}`}>
                    <TableCell>{slot.day}</TableCell>
                    <TableCell>{slot.class}</TableCell>
                    <TableCell>{slot.course}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Next Class</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm text-gray-500">Upcoming</p>
                  <p className="text-xl font-semibold text-gray-900">Computer Science</p>
                </div>
                <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">Today</Badge>
              </div>
              <p className="mt-3 text-sm text-gray-600">10:15 AM - 11:45 AM · Room 205 · Lab session</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Calendar className="size-4 text-slate-400" />
                <span>Next exam: 2026-08-01</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock3 className="size-4 text-slate-400" />
                <span>Faculty: Dr. R. Sharma</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export function AssignmentsPage() {
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Assignments</h2>
        <p className="text-sm text-gray-500">Track your current assignments, due dates, and download resources.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Upcoming Assignments</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {assignmentsList.map((assignment) => (
              <div key={assignment.title} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{assignment.title}</p>
                    <p className="text-sm text-gray-500">{assignment.subject}</p>
                  </div>
                  <Badge className={getStatusBadge(assignment.status)}>{assignment.status}</Badge>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-gray-600">
                  <span>Due: {assignment.due}</span>
                  <Button variant="secondary" size="sm" className="h-8">
                    <Download className="size-4 mr-2" /> Download
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Progress Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Assignments Completed</span>
                <span>67%</span>
              </div>
              <Progress value={67} className="h-2 rounded-full" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Pending Reviews</span>
                <span>2</span>
              </div>
              <Progress value={40} className="h-2 rounded-full" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Assignment History</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignmentsList.map((assignment) => (
                <TableRow key={assignment.title}>
                  <TableCell>{assignment.title}</TableCell>
                  <TableCell>{assignment.subject}</TableCell>
                  <TableCell>{assignment.due}</TableCell>
                  <TableCell><Badge className={getStatusBadge(assignment.status)}>{assignment.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function StudyMaterialsPage() {
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Study Materials</h2>
        <p className="text-sm text-gray-500">Access notes, PDFs, and downloadable resources for your courses.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {materialsList.map((material) => (
          <Card key={material.title} className="border-0 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-base font-semibold text-gray-900">{material.title}</p>
                  <p className="text-sm text-gray-500">{material.subject}</p>
                </div>
                <Badge className="bg-slate-50 text-slate-700 border-slate-200">{material.type}</Badge>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 text-sm text-gray-500">
                <span>{material.size}</span>
                <Button variant="secondary" size="sm" className="h-9">
                  <Download className="size-4 mr-2" /> Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Material Library</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {materialsList.map((material) => (
                <TableRow key={material.title}>
                  <TableCell>{material.title}</TableCell>
                  <TableCell>{material.subject}</TableCell>
                  <TableCell>{material.type}</TableCell>
                  <TableCell>{material.size}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function EventsPage() {
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Events</h2>
        <p className="text-sm text-gray-500">Discover upcoming campus events and explore event details.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {eventCards.map((event) => (
          <Card key={event.title} className="border-0 shadow-sm">
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold text-gray-900">{event.title}</p>
                  <p className="text-sm text-gray-500">{event.location}</p>
                </div>
                <Badge className="bg-cyan-50 text-cyan-700 border-cyan-200">{event.status}</Badge>
              </div>
              <div className="space-y-2 text-sm text-gray-600">
                <p>Date: {event.date}</p>
                <p>Venue: {event.location}</p>
              </div>
              <Button variant="secondary" size="sm" className="h-9">
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Event Calendar</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer
            id="events-calendar"
            className="h-72"
            config={{ attendees: { color: "#0ea5e9" } }}
          >
            <ResponsiveContainer>
              <LineChart data={eventCards.map((event, index) => ({ name: event.title, attendees: 20 + index * 5 }))}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fill: "#6b7280" }} />
                <YAxis tick={{ fill: "#6b7280" }} />
                <Tooltip />
                <Line type="monotone" dataKey="attendees" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

export function PlacementsPage() {
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Placements</h2>
        <p className="text-sm text-gray-500">Review company drives, eligibility criteria, and placement opportunities.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Upcoming Drives</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {placementCompanies.slice(0, 3).map((item) => (
              <div key={item.company} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-900">{item.company}</p>
                    <p className="text-sm text-gray-500">{item.role}</p>
                  </div>
                  <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200">{item.package}</Badge>
                </div>
                <p className="mt-3 text-sm text-gray-600">Eligibility: {item.eligibility}</p>
                <p className="text-sm text-gray-600">Drive Date: {item.driveDate}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Company List</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table className="min-w-full">
              <TableHeader>
                <TableRow>
                  <TableHead>Company</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Package</TableHead>
                  <TableHead>Eligibility</TableHead>
                  <TableHead>Drive Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {placementCompanies.map((company) => (
                  <TableRow key={company.company}>
                    <TableCell>{company.company}</TableCell>
                    <TableCell>{company.role}</TableCell>
                    <TableCell>{company.package}</TableCell>
                    <TableCell>{company.eligibility}</TableCell>
                    <TableCell>{company.driveDate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export function AttendanceManagementPage() {
  const [records, setRecords] = useState([
    { id: "1", date: "2026-06-20", className: "CS101", subject: "Mathematics", present: 28, absent: 2 },
    { id: "2", date: "2026-06-19", className: "CS101", subject: "Physics", present: 25, absent: 5 },
  ])
  const [form, setForm] = useState({ date: "2026-06-21", className: "CS101", subject: "Chemistry", present: "0", absent: "0" })

  const handleSubmit = () => {
    setRecords([{ ...form, id: String(Date.now()) }, ...records])
    setForm({ date: "2026-06-21", className: "CS101", subject: "", present: "0", absent: "0" })
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Attendance Management</h2>
        <p className="text-sm text-gray-500">Mark attendance and review attendance records for your classes.</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Mark Attendance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label>Date</Label>
              <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Class</Label>
              <Input value={form.className} onChange={(e) => setForm({ ...form, className: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Subject</Label>
              <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Present</Label>
              <Input type="number" min="0" value={form.present} onChange={(e) => setForm({ ...form, present: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Absent</Label>
              <Input type="number" min="0" value={form.absent} onChange={(e) => setForm({ ...form, absent: e.target.value })} />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSubmit}>
              <Plus className="size-4 mr-2" /> Save Attendance
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Attendance Records</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Present</TableHead>
                <TableHead>Absent</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {records.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>{record.date}</TableCell>
                  <TableCell>{record.className}</TableCell>
                  <TableCell>{record.subject}</TableCell>
                  <TableCell>{record.present}</TableCell>
                  <TableCell>{record.absent}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function MarksEntryPage() {
  const [marks, setMarks] = useState([
    { student: "John Doe", subject: "Mathematics", marks: 88 },
    { student: "Jane Wilson", subject: "Physics", marks: 81 },
  ])
  const [form, setForm] = useState({ student: "", subject: "", marks: "" })

  const handleSubmit = () => {
    if (!form.student || !form.subject || !form.marks) return
    setMarks([{ student: form.student, subject: form.subject, marks: parseInt(form.marks, 10) }, ...marks])
    setForm({ student: "", subject: "", marks: "" })
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Marks Entry</h2>
        <p className="text-sm text-gray-500">Enter and manage student marks in this section.</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Enter Marks</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Student Name</Label>
              <Input value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Subject</Label>
              <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Marks</Label>
              <Input type="number" min="0" max="100" value={form.marks} onChange={(e) => setForm({ ...form, marks: e.target.value })} />
            </div>
            <div className="flex items-end justify-end">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSubmit}>
                <Plus className="size-4 mr-2" /> Save
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Student Marks</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Marks</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {marks.map((row, index) => (
                <TableRow key={`${row.student}-${index}`}>
                  <TableCell>{row.student}</TableCell>
                  <TableCell>{row.subject}</TableCell>
                  <TableCell>{row.marks}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function AssignmentsManagementPage() {
  const [assignments, setAssignments] = useState(assignmentsList)
  const [form, setForm] = useState({ title: "", subject: "", due: "", description: "" })

  const handleSubmit = () => {
    if (!form.title || !form.subject || !form.due) return
    setAssignments([{ title: form.title, subject: form.subject, due: form.due, status: "Pending" }, ...assignments])
    setForm({ title: "", subject: "", due: "", description: "" })
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Assignment Management</h2>
        <p className="text-sm text-gray-500">Create assignments and manage submission deadlines.</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Create Assignment</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Subject</Label>
              <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Due Date</Label>
              <Input type="date" value={form.due} onChange={(e) => setForm({ ...form, due: e.target.value })} />
            </div>
            <div className="flex items-end justify-end">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSubmit}>
                <Plus className="size-4 mr-2" /> Create
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <Label>Description</Label>
            <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Assignment List</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignments.map((assignment) => (
                <TableRow key={`${assignment.title}-${assignment.due}`}>
                  <TableCell>{assignment.title}</TableCell>
                  <TableCell>{assignment.subject}</TableCell>
                  <TableCell>{assignment.due}</TableCell>
                  <TableCell><Badge className={getStatusBadge(assignment.status)}>{assignment.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function StudyMaterialsManagementPage() {
  const [resources, setResources] = useState(materialsList)
  const [form, setForm] = useState({ title: "", subject: "", type: "PDF", size: "" })

  const handleSubmit = () => {
    if (!form.title || !form.subject || !form.size) return
    setResources([{ title: form.title, subject: form.subject, type: form.type, size: form.size }, ...resources])
    setForm({ title: "", subject: "", type: "PDF", size: "" })
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Study Material Management</h2>
        <p className="text-sm text-gray-500">Upload notes and PDFs, and organize learning resources.</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Upload Material</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Subject</Label>
              <Input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="PDF">PDF</SelectItem>
                  <SelectItem value="Notes">Notes</SelectItem>
                  <SelectItem value="Video">Video</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end justify-end">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSubmit}>
                <Plus className="size-4 mr-2" /> Upload
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <Label>File Size</Label>
            <Input value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} placeholder="e.g. 3.2 MB" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Resource Library</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resources.map((resource) => (
                <TableRow key={`${resource.title}-${resource.subject}`}>
                  <TableCell>{resource.title}</TableCell>
                  <TableCell>{resource.subject}</TableCell>
                  <TableCell>{resource.type}</TableCell>
                  <TableCell>{resource.size}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function TimetableManagementPage() {
  const [entries, setEntries] = useState(timetableSlots)
  const [form, setForm] = useState({ day: "Monday", classTime: "08:30 - 10:00", course: "", room: "" })

  const handleSubmit = () => {
    if (!form.course || !form.room) return
    setEntries([{ day: form.day, class: form.classTime, course: form.course, room: form.room }, ...entries])
    setForm({ day: "Monday", classTime: "08:30 - 10:00", course: "", room: "" })
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Timetable Management</h2>
        <p className="text-sm text-gray-500">Create and edit timetable entries for upcoming classes.</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Create Schedule Entry</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label>Day</Label>
              <Select value={form.day} onValueChange={(v) => setForm({ ...form, day: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Monday">Monday</SelectItem>
                  <SelectItem value="Tuesday">Tuesday</SelectItem>
                  <SelectItem value="Wednesday">Wednesday</SelectItem>
                  <SelectItem value="Thursday">Thursday</SelectItem>
                  <SelectItem value="Friday">Friday</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Class Time</Label>
              <Input value={form.classTime} onChange={(e) => setForm({ ...form, classTime: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Course</Label>
              <Input value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Room</Label>
              <Input value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} />
            </div>
            <div className="flex items-end justify-end">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSubmit}>
                <Plus className="size-4 mr-2" /> Add
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Current Timetable</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Day</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Room</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {entries.map((entry, index) => (
                <TableRow key={`${entry.day}-${index}`}>
                  <TableCell>{entry.day}</TableCell>
                  <TableCell>{entry.class}</TableCell>
                  <TableCell>{entry.course}</TableCell>
                  <TableCell>{entry.room || "N/A"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function EventsManagementPage() {
  const [events, setEvents] = useState(eventCards)
  const [form, setForm] = useState({ title: "", date: "", location: "", status: "Upcoming" })

  const handleSubmit = () => {
    if (!form.title || !form.date || !form.location) return
    setEvents([{ title: form.title, date: form.date, location: form.location, status: form.status }, ...events])
    setForm({ title: "", date: "", location: "", status: "Upcoming" })
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Events Management</h2>
        <p className="text-sm text-gray-500">Create campus events and maintain the event list.</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Create Event</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Event Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Date</Label>
              <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Location</Label>
              <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            </div>
            <div className="flex items-end justify-end">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSubmit}>
                <Plus className="size-4 mr-2" /> Publish
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Event List</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {events.map((event) => (
                <TableRow key={`${event.title}-${event.date}`}>
                  <TableCell>{event.title}</TableCell>
                  <TableCell>{event.date}</TableCell>
                  <TableCell>{event.location}</TableCell>
                  <TableCell><Badge className={getStatusBadge(event.status)}>{event.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function NoticesManagementPage() {
  const [notices, setNotices] = useState([
    { title: "Exam Schedule Released", issuedOn: "2026-06-10", status: "Active" },
    { title: "Holiday Notice", issuedOn: "2026-06-05", status: "Active" },
  ])
  const [form, setForm] = useState({ title: "", message: "" })

  const handleSubmit = () => {
    if (!form.title || !form.message) return
    setNotices([{ title: form.title, issuedOn: new Date().toISOString().split("T")[0], status: "Active" }, ...notices])
    setForm({ title: "", message: "" })
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Notices Management</h2>
        <p className="text-sm text-gray-500">Create campus notices and keep students informed with timely updates.</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Create Notice</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2 md:col-span-3">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="space-y-2 md:col-span-3">
              <Label>Message</Label>
              <Textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
          </div>
          <div className="mt-4 flex justify-end">
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSubmit}>
              <Plus className="size-4 mr-2" /> Publish Notice
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Notice History</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Issued On</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {notices.map((notice) => (
                <TableRow key={`${notice.title}-${notice.issuedOn}`}>
                  <TableCell>{notice.title}</TableCell>
                  <TableCell>{notice.issuedOn}</TableCell>
                  <TableCell><Badge className={getStatusBadge(notice.status)}>{notice.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function LeaveManagementPage() {
  const [applications, setApplications] = useState([
    { student: "Rahul Sharma", from: "2026-06-21", to: "2026-06-23", reason: "Medical", status: "Approved" },
    { student: "Priya Singh", from: "2026-06-18", to: "2026-06-19", reason: "Personal", status: "Pending" },
  ])
  const [form, setForm] = useState({ student: "", from: "", to: "", reason: "" })

  const handleSubmit = () => {
    if (!form.student || !form.from || !form.to || !form.reason) return
    setApplications([{ student: form.student, from: form.from, to: form.to, reason: form.reason, status: "Pending" }, ...applications])
    setForm({ student: "", from: "", to: "", reason: "" })
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Leave Management</h2>
        <p className="text-sm text-gray-500">Track leave applications and monitor their current status.</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Leave Application</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label>Student Name</Label>
              <Input value={form.student} onChange={(e) => setForm({ ...form, student: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>From</Label>
              <Input type="date" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>To</Label>
              <Input type="date" value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} />
            </div>
            <div className="flex items-end justify-end">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSubmit}>
                <Plus className="size-4 mr-2" /> Submit
              </Button>
            </div>
          </div>
          <div className="mt-4">
            <Label>Reason</Label>
            <Textarea rows={3} value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Leave Status</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead>Reason</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {applications.map((application, index) => (
                <TableRow key={`${application.student}-${index}`}>
                  <TableCell>{application.student}</TableCell>
                  <TableCell>{application.from}</TableCell>
                  <TableCell>{application.to}</TableCell>
                  <TableCell>{application.reason}</TableCell>
                  <TableCell><Badge className={getStatusBadge(application.status)}>{application.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function StudentManagementPage() {
  const [students, setStudents] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  const fetchStudents = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: "1", limit: "50" })
      if (search) params.set("search", search)
      const res = await fetch(`/api/students?${params}`)
      if (res.ok) {
        const data = await res.json()
        setStudents(data.students || [])
      }
    } catch {
      setStudents([])
    } finally {
      setLoading(false)
    }
  }, [search])

  useEffect(() => {
    fetchStudents()
  }, [fetchStudents])

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Student Management</h2>
          <p className="text-sm text-gray-500">Manage student records with search and list controls.</p>
        </div>
        <div className="w-full sm:w-72">
          <Label>Search students</Label>
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, enrollment no, or email" />
        </div>
      </div>

      <Card className="border-0 shadow-sm overflow-x-auto">
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">
              {[...Array(4)].map((_, index) => (
                <Skeleton key={index} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <Table className="min-w-full">
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Enrollment</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell>{student.user?.name}</TableCell>
                    <TableCell>{student.enrollmentNo}</TableCell>
                    <TableCell>{student.user?.email}</TableCell>
                    <TableCell>{student.department?.name}</TableCell>
                    <TableCell>{student.status || "Active"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function FacultyManagementPage() {
  const [faculties, setFaculties] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  const fetchFaculties = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({ page: "1", limit: "50" })
      if (search) params.set("search", search)
      const res = await fetch(`/api/faculty?${params}`)
      if (res.ok) {
        const data = await res.json()
        setFaculties(data.faculties || [])
      }
    } catch {
      setFaculties([])
    } finally {
      setLoading(false)
    }
  }, [search])

  useEffect(() => {
    fetchFaculties()
  }, [fetchFaculties])

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Faculty Management</h2>
          <p className="text-sm text-gray-500">Manage faculty records with search and filtering options.</p>
        </div>
        <div className="w-full sm:w-72">
          <Label>Search faculty</Label>
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name, employee ID, or email" />
        </div>
      </div>

      <Card className="border-0 shadow-sm overflow-x-auto">
        <CardContent className="p-0">
          {loading ? (
            <div className="p-6 space-y-3">
              {[...Array(4)].map((_, index) => (
                <Skeleton key={index} className="h-12 w-full" />
              ))}
            </div>
          ) : (
            <Table className="min-w-full">
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Employee ID</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Designation</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {faculties.map((faculty) => (
                  <TableRow key={faculty.id}>
                    <TableCell>{faculty.user?.name}</TableCell>
                    <TableCell>{faculty.employeeId}</TableCell>
                    <TableCell>{faculty.user?.email}</TableCell>
                    <TableCell>{faculty.department?.name}</TableCell>
                    <TableCell>{faculty.designation || "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export function CourseManagementPage() {
  const courses = [
    { code: "CS101", name: "Data Structures", credits: 4, department: "Computer Science" },
    { code: "PH102", name: "Thermodynamics", credits: 3, department: "Physics" },
    { code: "CH103", name: "Organic Chemistry", credits: 3, department: "Chemistry" },
    { code: "EN104", name: "Communication Skills", credits: 2, department: "English" },
  ]

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Course Management</h2>
        <p className="text-sm text-gray-500">Manage course offerings, credit structure, and department-specific courses.</p>
      </div>

      <Card className="border-0 shadow-sm overflow-x-auto">
        <CardContent className="p-0">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Course Code</TableHead>
                <TableHead>Course Name</TableHead>
                <TableHead>Credits</TableHead>
                <TableHead>Department</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {courses.map((course) => (
                <TableRow key={course.code}>
                  <TableCell>{course.code}</TableCell>
                  <TableCell>{course.name}</TableCell>
                  <TableCell>{course.credits}</TableCell>
                  <TableCell>{course.department}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function ExaminationManagementPage() {
  const exams = [
    { course: "Mathematics", date: "2026-08-05", time: "09:00 AM", room: "205" },
    { course: "Physics", date: "2026-08-07", time: "01:00 PM", room: "102" },
    { course: "Computer Science", date: "2026-08-10", time: "09:00 AM", room: "309" },
  ]
  const results = [
    { exam: "Midterm 1", average: "78%", highest: "95%" },
    { exam: "Midterm 2", average: "81%", highest: "98%" },
  ]

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Examination Management</h2>
        <p className="text-sm text-gray-500">Manage exam schedules and review results performance.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Exam Schedules</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table className="min-w-full">
              <TableHeader>
                <TableRow>
                  <TableHead>Course</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Room</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exams.map((exam) => (
                  <TableRow key={`${exam.course}-${exam.date}`}>
                    <TableCell>{exam.course}</TableCell>
                    <TableCell>{exam.date}</TableCell>
                    <TableCell>{exam.time}</TableCell>
                    <TableCell>{exam.room}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Results Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {results.map((result) => (
              <div key={result.exam} className="rounded-3xl border border-slate-200 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-gray-900">{result.exam}</p>
                  <Badge className="bg-slate-50 text-slate-700 border-slate-200">Average {result.average}</Badge>
                </div>
                <p className="text-sm text-gray-600">Highest Score: {result.highest}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export function NotificationsManagementPage() {
  const [targetRole, setTargetRole] = useState("all")
  const [form, setForm] = useState({ title: "", message: "" })
  const [history, setHistory] = useState([
    { title: "Library Timing Update", date: "2026-06-18", target: "All" },
    { title: "New Lab Equipment", date: "2026-06-12", target: "Faculty" },
  ])

  const handleSend = () => {
    if (!form.title || !form.message) return
    setHistory([{ title: form.title, date: new Date().toISOString().split("T")[0], target: targetRole === "all" ? "All" : targetRole }, ...history])
    setForm({ title: "", message: "" })
    setTargetRole("all")
  }

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Notifications Management</h2>
        <p className="text-sm text-gray-500">Create announcements and review notification history.</p>
      </div>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Create Notification</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2 md:col-span-3">
              <Label>Title</Label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div className="space-y-2 md:col-span-3">
              <Label>Message</Label>
              <Textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label>Target</Label>
              <Select value={targetRole} onValueChange={setTargetRole}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Everyone</SelectItem>
                  <SelectItem value="admin">Admins</SelectItem>
                  <SelectItem value="faculty">Faculty</SelectItem>
                  <SelectItem value="student">Students</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end justify-end">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white" onClick={handleSend}>
                <Bell className="size-4 mr-2" /> Publish
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">History</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table className="min-w-full">
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Target</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((item) => (
                <TableRow key={`${item.title}-${item.date}`}>
                  <TableCell>{item.title}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.target}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export function AnalyticsPage() {
  const analyticsData = [
    { name: "Admissions", value: 320 },
    { name: "Enrollment", value: 284 },
    { name: "Placements", value: 196 },
    { name: "Events", value: 42 },
  ]

  const chartData = [
    { month: "Jan", students: 120, placements: 35 },
    { month: "Feb", students: 138, placements: 42 },
    { month: "Mar", students: 150, placements: 58 },
    { month: "Apr", students: 168, placements: 74 },
    { month: "May", students: 184, placements: 82 },
    { month: "Jun", students: 196, placements: 95 },
  ]

  return (
    <div className="p-4 md:p-6 space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Analytics</h2>
        <p className="text-sm text-gray-500">Review dashboard metrics and performance charts for the institution.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="space-y-2 p-5">
            <div className="flex items-center gap-3">
              <GraduationCap className="size-5 text-emerald-600" />
              <div>
                <p className="text-sm text-gray-500">New Admissions</p>
                <p className="text-2xl font-semibold text-gray-900">320</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="space-y-2 p-5">
            <div className="flex items-center gap-3">
              <Users className="size-5 text-sky-600" />
              <div>
                <p className="text-sm text-gray-500">Active Students</p>
                <p className="text-2xl font-semibold text-gray-900">2,840</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="space-y-2 p-5">
            <div className="flex items-center gap-3">
              <Briefcase className="size-5 text-cyan-600" />
              <div>
                <p className="text-sm text-gray-500">Placements</p>
                <p className="text-2xl font-semibold text-gray-900">196</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-sm">
          <CardContent className="space-y-2 p-5">
            <div className="flex items-center gap-3">
              <TrendingUp className="size-5 text-amber-600" />
              <div>
                <p className="text-sm text-gray-500">Retention Rate</p>
                <p className="text-2xl font-semibold text-gray-900">92%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Enrollment Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer id="analytics-enrollment" className="h-72" config={{ students: { color: "#0ea5e9" }, placements: { color: "#10b981" } }}>
              <ResponsiveContainer>
                <LineChart data={chartData} margin={{ left: -16, right: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" tick={{ fill: "#6b7280" }} />
                  <YAxis tick={{ fill: "#6b7280" }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="students" stroke="#0ea5e9" strokeWidth={3} />
                  <Line type="monotone" dataKey="placements" stroke="#10b981" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Performance Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3">
              {analyticsData.map((item, index) => (
                <div key={item.name} className="rounded-3xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-gray-500">{item.name}</p>
                      <p className="text-xl font-semibold text-gray-900">{item.value}</p>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-slate-100 grid place-items-center text-slate-700" style={{ color: colors[index % colors.length] }}>
                      <ShieldCheck className="size-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
