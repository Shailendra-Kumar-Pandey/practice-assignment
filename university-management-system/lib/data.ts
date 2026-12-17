export type StudentStatus = "Active" | "On Leave" | "Honors";

export interface Student {
  id: string;
  name: string;
  email: string;
  department: string;
  year: string;
  gpa: number;
  attendance: number;
  status: StudentStatus;
  phone: string;
  advisor: string;
  enrollmentDate: string;
  enrolledCourses: string[];
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  department: string;
  title: string;
  office: string;
  experienceYears: number;
  status: "Available" | "In Lecture" | "On Sabbatical";
  courses: string[];
}

export const STUDENTS: Student[] = [
  {
    id: "101",
    name: "Aarav Sharma",
    email: "aarav.sharma@university.edu",
    department: "Computer Science",
    year: "3rd Year",
    gpa: 3.86,
    attendance: 94,
    status: "Honors",
    phone: "+1 (555) 234-8810",
    advisor: "Dr. Elena Vance",
    enrollmentDate: "Sep 2024",
    enrolledCourses: [
      "Algorithms & Complexity",
      "Distributed Systems",
      "Database Internals",
      "Machine Learning",
    ],
  },
  {
    id: "102",
    name: "Maya Lin",
    email: "maya.lin@university.edu",
    department: "Data Science",
    year: "2nd Year",
    gpa: 3.74,
    attendance: 91,
    status: "Active",
    phone: "+1 (555) 298-4412",
    advisor: "Prof. Marcus Sterling",
    enrollmentDate: "Sep 2025",
    enrolledCourses: [
      "Statistical Inference",
      "Applied Linear Algebra",
      "Python for Data Science",
      "Data Visualization",
    ],
  },
  {
    id: "103",
    name: "Liam O'Connor",
    email: "liam.oconnor@university.edu",
    department: "Electrical Engineering",
    year: "4th Year",
    gpa: 3.62,
    attendance: 88,
    status: "Active",
    phone: "+1 (555) 371-9023",
    advisor: "Dr. Priya Nair",
    enrollmentDate: "Sep 2023",
    enrolledCourses: [
      "Digital Signal Processing",
      "VLSI Design",
      "Embedded Systems",
      "Control Theory",
    ],
  },
  {
    id: "104",
    name: "Sofia Martinez",
    email: "sofia.martinez@university.edu",
    department: "Business Administration",
    year: "3rd Year",
    gpa: 3.91,
    attendance: 96,
    status: "Honors",
    phone: "+1 (555) 482-1190",
    advisor: "Prof. Daniel Brooks",
    enrollmentDate: "Sep 2024",
    enrolledCourses: [
      "Corporate Finance",
      "Organizational Strategy",
      "Operations Analytics",
      "Business Ethics",
    ],
  },
  {
    id: "105",
    name: "Noah Patel",
    email: "noah.patel@university.edu",
    department: "Computer Science",
    year: "1st Year",
    gpa: 3.45,
    attendance: 84,
    status: "Active",
    phone: "+1 (555) 519-7734",
    advisor: "Dr. Elena Vance",
    enrollmentDate: "Sep 2026",
    enrolledCourses: [
      "Discrete Mathematics",
      "Introduction to Systems",
      "Data Structures",
      "Technical Writing",
    ],
  },
  {
    id: "106",
    name: "Chloe Kim",
    email: "chloe.kim@university.edu",
    department: "Mathematics",
    year: "4th Year",
    gpa: 3.95,
    attendance: 98,
    status: "Honors",
    phone: "+1 (555) 603-2218",
    advisor: "Dr. Samuel Wright",
    enrollmentDate: "Sep 2023",
    enrolledCourses: [
      "Real Analysis",
      "Topology",
      "Stochastic Processes",
      "Number Theory",
    ],
  },
  {
    id: "107",
    name: "Ethan Brooks",
    email: "ethan.brooks@university.edu",
    department: "Mechanical Engineering",
    year: "2nd Year",
    gpa: 3.18,
    attendance: 79,
    status: "On Leave",
    phone: "+1 (555) 744-5501",
    advisor: "Prof. Hannah Reed",
    enrollmentDate: "Sep 2025",
    enrolledCourses: [
      "Thermodynamics",
      "Fluid Mechanics",
      "CAD & Manufacturing",
    ],
  },
  {
    id: "108",
    name: "Zara Ahmed",
    email: "zara.ahmed@university.edu",
    department: "Data Science",
    year: "3rd Year",
    gpa: 3.82,
    attendance: 93,
    status: "Active",
    phone: "+1 (555) 891-3345",
    advisor: "Prof. Marcus Sterling",
    enrollmentDate: "Sep 2024",
    enrolledCourses: [
      "Deep Learning",
      "Big Data Engineering",
      "Natural Language Processing",
      "Ethics in AI",
    ],
  },
];

export const TEACHERS: Teacher[] = [
  {
    id: "T-201",
    name: "Dr. Elena Vance",
    email: "elena.vance@university.edu",
    department: "Computer Science",
    title: "Professor & Chair",
    office: "Turing Hall 402",
    experienceYears: 14,
    status: "Available",
    courses: ["Algorithms & Complexity", "Distributed Systems"],
  },
  {
    id: "T-202",
    name: "Prof. Marcus Sterling",
    email: "marcus.sterling@university.edu",
    department: "Data Science",
    title: "Associate Professor",
    office: "Euler Wing 215",
    experienceYears: 10,
    status: "In Lecture",
    courses: ["Statistical Inference", "Deep Learning"],
  },
  {
    id: "T-203",
    name: "Dr. Priya Nair",
    email: "priya.nair@university.edu",
    department: "Electrical Engineering",
    title: "Professor",
    office: "Maxwell Lab 308",
    experienceYears: 12,
    status: "Available",
    courses: ["Digital Signal Processing", "Embedded Systems"],
  },
  {
    id: "T-204",
    name: "Prof. Daniel Brooks",
    email: "daniel.brooks@university.edu",
    department: "Business Administration",
    title: "Senior Lecturer",
    office: "Commerce Center 118",
    experienceYears: 8,
    status: "Available",
    courses: ["Corporate Finance", "Organizational Strategy"],
  },
  {
    id: "T-205",
    name: "Dr. Samuel Wright",
    email: "samuel.wright@university.edu",
    department: "Mathematics",
    title: "Professor",
    office: "Euler Wing 310",
    experienceYears: 18,
    status: "On Sabbatical",
    courses: ["Real Analysis", "Topology"],
  },
  {
    id: "T-206",
    name: "Prof. Hannah Reed",
    email: "hannah.reed@university.edu",
    department: "Mechanical Engineering",
    title: "Assistant Professor",
    office: "Newton Block 104",
    experienceYears: 6,
    status: "In Lecture",
    courses: ["Thermodynamics", "Fluid Mechanics"],
  },
];

export const SURVEY_DATA = [
  { month: "Jan", high: 19, low: 7 },
  { month: "Feb", high: 15, low: 11 },
  { month: "Mar", high: 14, low: 22 },
  { month: "Apr", high: 24, low: 18 },
  { month: "May", high: 25, low: 31 },
  { month: "Jun", high: 19, low: 13 },
  { month: "Jul", high: 22, low: 26 },
  { month: "Aug", high: 24, low: 16 },
  { month: "Sep", high: 25, low: 31 },
];

export const HOMEWORK_STATUS = [
  { subject: "Mathematics", due: "Due: Tomorrow", progress: 85, color: "bg-emerald-500", textColor: "text-emerald-600" },
  { subject: "Science", due: "Due: Today", progress: 65, color: "bg-amber-400", textColor: "text-amber-600" },
  { subject: "English", due: "Due: Next Week", progress: 45, color: "bg-cyan-400", textColor: "text-cyan-600" },
  { subject: "History", due: "Due: Friday", progress: 92, color: "bg-indigo-600", textColor: "text-indigo-600" },
];

export function getStudentById(id: string): Student | undefined {
  return STUDENTS.find((student) => student.id === id);
}

export function getStudentDepartments(): string[] {
  return Array.from(new Set(STUDENTS.map((s) => s.department)));
}

export function getTeacherDepartments(): string[] {
  return Array.from(new Set(TEACHERS.map((t) => t.department)));
}
