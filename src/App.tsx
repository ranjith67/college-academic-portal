import React, { useState } from "react";
import {
  Home,
  Users,
  GraduationCap,
  BarChart3,
  MessageSquare,
  Upload,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  Menu,
  X,
  LogOut,
  Bell,
  Search,
  Download,
  Award,
  Briefcase,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import './App.css';

// Types
type UserRole = "guest" | "student" | "teacher" | "admin" | "applicant";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface Application {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
  branch: string;
  status: "pending" | "approved" | "rejected";
  submittedDate: string;
  documents: string[];
}

interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status?: "pending" | "submitted" | "graded";
  marks?: number;
  totalMarks?: number;
  feedback?: string;
}

interface Student {
  id: string;
  name: string;
  usn: string;
  branch: string;
  semester: number;
  year: number;
  admissionType: string;
  cgpa: number;
  placementStatus: boolean;
  companyName?: string;
  profileCompletion: number;
}

// Mock Data
const admissionData = [
  { year: "2020", admissions: 450, target: 500 },
  { year: "2021", admissions: 480, target: 500 },
  { year: "2022", admissions: 420, target: 500 },
  { year: "2023", admissions: 510, target: 520 },
  { year: "2024", admissions: 490, target: 550 },
];

const departmentData = [
  { department: "CSE", students: 120 },
  { department: "ECE", students: 90 },
  { department: "MECH", students: 85 },
  { department: "CIVIL", students: 70 },
  { department: "EEE", students: 65 },
];

const mockApplications: Application[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    email: "rahul@email.com",
    phone: "9876543210",
    course: "B.Tech",
    branch: "CSE",
    status: "pending",
    submittedDate: "2024-12-28",
    documents: ["TC", "Marksheet", "Photo"],
  },
  {
    id: "2",
    name: "Priya Patel",
    email: "priya@email.com",
    phone: "9876543211",
    course: "B.Tech",
    branch: "ECE",
    status: "pending",
    submittedDate: "2024-12-27",
    documents: ["TC", "Marksheet", "Photo", "ID Proof"],
  },
  {
    id: "3",
    name: "Amit Kumar",
    email: "amit@email.com",
    phone: "9876543212",
    course: "B.Tech",
    branch: "MECH",
    status: "approved",
    submittedDate: "2024-12-26",
    documents: ["TC", "Marksheet", "Photo"],
  },
];

const mockAssignments: Assignment[] = [
  {
    id: "1",
    title: "Data Structures - Binary Trees",
    subject: "DSA",
    dueDate: "2025-01-05",
    status: "pending",
    totalMarks: 20,
  },
  {
    id: "2",
    title: "DBMS - Normalization Assignment",
    subject: "DBMS",
    dueDate: "2025-01-08",
    status: "submitted",
    totalMarks: 15,
  },
  {
    id: "3",
    title: "Web Development - React Project",
    subject: "Web Dev",
    dueDate: "2024-12-20",
    status: "graded",
    marks: 18,
    totalMarks: 20,
    feedback: "Excellent work!",
  },
];

// Components
const Navbar: React.FC<{ user: User | null; onLogout: () => void }> = ({
  user,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-3">
            <GraduationCap className="w-8 h-8" />
            <span className="text-xl font-bold">College Portal</span>
          </div>

          {user && (
            <>
              <div className="hidden md:flex items-center space-x-6">
                <button className="hover:text-blue-200 transition flex items-center space-x-1">
                  <Bell className="w-5 h-5" />
                  <span className="text-sm">Notifications</span>
                </button>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center font-semibold">
                    {user.name.charAt(0)}
                  </div>
                  <span className="text-sm">{user.name}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-1 hover:text-blue-200 transition"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {mobileMenuOpen && user && (
        <div className="md:hidden bg-blue-700 px-4 py-3 space-y-2">
          <div className="flex items-center space-x-2 py-2">
            <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center font-semibold">
              {user.name.charAt(0)}
            </div>
            <span>{user.name}</span>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center space-x-2 py-2 hover:text-blue-200"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      )}
    </nav>
  );
};

const LandingPage: React.FC<{ onNavigate: (page: string) => void }> = ({
  onNavigate,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            College Unified Portal
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Admission & Academic Management System
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => onNavigate("login")}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Student/Faculty Login
            </button>
            <button
              onClick={() => onNavigate("apply")}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Apply for Admission
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <Users className="w-12 h-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Online Admission</h3>
            <p className="text-gray-600">
              Apply online, track your application status, and get instant
              updates
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <FileText className="w-12 h-12 text-green-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">Academic Portal</h3>
            <p className="text-gray-600">
              Access assignments, submit work, and view your academic progress
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <MessageSquare className="w-12 h-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">AI Support</h3>
            <p className="text-gray-600">
              Get instant answers to your queries with our AI-powered chatbot
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-8">
            Why Choose Us?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Fully Digital Process</h4>
                <p className="text-gray-600 text-sm">
                  No paperwork, everything online
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Real-time Tracking</h4>
                <p className="text-gray-600 text-sm">
                  Monitor your application status anytime
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">Transparent System</h4>
                <p className="text-gray-600 text-sm">
                  Clear communication at every step
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold mb-1">24/7 AI Support</h4>
                <p className="text-gray-600 text-sm">
                  Get help whenever you need it
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const LoginPage: React.FC<{
  onLogin: (user: User) => void;
  onBack: () => void;
}> = ({ onLogin, onBack }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "teacher" | "admin">("student");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const mockUser: User = {
      id: "1",
      name:
        role === "student"
          ? "Rajesh Kumar"
          : role === "teacher"
          ? "Dr. Sharma"
          : "Admin User",
      email,
      role,
    };
    onLogin(mockUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full">
        <button
          onClick={onBack}
          className="text-blue-600 hover:text-blue-800 mb-4 flex items-center"
        >
          ← Back to Home
        </button>
        <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <select
              value={role}
              onChange={(e) =>
                setRole(e.target.value as "student" | "teacher" | "admin")
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your password"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 mt-4">
          Demo: Use any email/password to login
        </p>
      </div>
    </div>
  );
};

const ApplicationForm: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    course: "",
    branch: "",
    quota: "",
    address: "",
  });

  const [files, setFiles] = useState<{ [key: string]: File | null }>({
    photo: null,
    tc: null,
    marksheet10: null,
    marksheet12: null,
    idProof: null,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "Application submitted successfully! You will receive updates via email."
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={onBack}
          className="text-blue-600 hover:text-blue-800 mb-4 flex items-center"
        >
          ← Back to Home
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-6">
            Admission Application Form
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Fill in all the details to apply for admission
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) =>
                    setFormData({ ...formData, dob: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender *
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Course *
                </label>
                <select
                  value={formData.course}
                  onChange={(e) =>
                    setFormData({ ...formData, course: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Course</option>
                  <option value="btech">B.Tech</option>
                  <option value="mtech">M.Tech</option>
                  <option value="mba">MBA</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Branch *
                </label>
                <select
                  value={formData.branch}
                  onChange={(e) =>
                    setFormData({ ...formData, branch: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Branch</option>
                  <option value="cse">Computer Science</option>
                  <option value="ece">Electronics</option>
                  <option value="mech">Mechanical</option>
                  <option value="civil">Civil</option>
                  <option value="eee">Electrical</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Admission Type *
                </label>
                <select
                  value={formData.quota}
                  onChange={(e) =>
                    setFormData({ ...formData, quota: e.target.value })
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select Type</option>
                  <option value="cet">CET</option>
                  <option value="comedk">COMEDK</option>
                  <option value="management">Management</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address *
              </label>
              <textarea
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                rows={3}
                required
              />
            </div>

            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-4">Upload Documents</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries({
                  photo: "Passport Photo",
                  tc: "Transfer Certificate",
                  marksheet10: "10th Marksheet",
                  marksheet12: "12th Marksheet",
                  idProof: "ID Proof (Aadhar/PAN)",
                }).map(([key, label]) => (
                  <div key={key}>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {label} *
                    </label>
                    <input
                      type="file"
                      onChange={(e) =>
                        setFiles({
                          ...files,
                          [key]: e.target.files?.[0] || null,
                        })
                      }
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <input type="checkbox" id="terms" required className="w-4 h-4" />
              <label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the terms and conditions and certify that all
                information provided is accurate
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Submit Application
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

const StudentDashboard: React.FC = () => {
  const student: Student = {
    id: "1",
    name: "Rajesh Kumar",
    usn: "1CR21CS001",
    branch: "Computer Science",
    semester: 5,
    year: 3,
    admissionType: "CET",
    cgpa: 8.7,
    placementStatus: true,
    companyName: "TCS",
    profileCompletion: 85,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Student Dashboard</h1>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-lg p-6 shadow-lg">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold">{student.name}</h2>
                <p className="text-blue-100">{student.usn}</p>
              </div>
              <GraduationCap className="w-12 h-12 opacity-80" />
            </div>
            <div className="space-y-1 text-sm">
              <p>
                <span className="font-semibold">Branch:</span> {student.branch}
              </p>
              <p>
                <span className="font-semibold">Semester:</span>{" "}
                {student.semester} | Year: {student.year}
              </p>
              <p>
                <span className="font-semibold">Admission:</span>{" "}
                {student.admissionType}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Academic Performance</h3>
              <Award className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">
                {student.cgpa}
              </div>
              <p className="text-gray-600">CGPA</p>
            </div>
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Profile Completion</span>
                <span className="font-semibold">
                  {student.profileCompletion}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div
                  className="bg-blue-600 h-2 rounded-full"
                  style={{ width: `${student.profileCompletion}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Placement Status</h3>
              <Briefcase className="w-8 h-8 text-green-500" />
            </div>
            {student.placementStatus ? (
              <div className="text-center">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <p className="text-lg font-semibold text-green-600">Placed!</p>
                <p className="text-gray-600 mt-2">
                  Company: {student.companyName}
                </p>
              </div>
            ) : (
              <div className="text-center">
                <Clock className="w-12 h-12 text-orange-500 mx-auto mb-2" />
                <p className="text-gray-600">Not Placed Yet</p>
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <FileText className="w-6 h-6 mr-2 text-blue-600" />
              Assignments
            </h3>
            <div className="space-y-3">
              {mockAssignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="border rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold">{assignment.title}</h4>
                      <p className="text-sm text-gray-600">
                        {assignment.subject}
                      </p>
                    </div>
                    {assignment.status === "pending" && (
                      <Clock className="w-5 h-5 text-orange-500" />
                    )}
                    {assignment.status === "submitted" && (
                      <Upload className="w-5 h-5 text-blue-500" />
                    )}
                    {assignment.status === "graded" && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">
                      Due: {assignment.dueDate}
                    </span>
                    {assignment.status === "graded" && (
                      <span className="font-semibold text-green-600">
                        {assignment.marks}/{assignment.totalMarks}
                      </span>
                    )}
                  </div>
                  {assignment.status === "pending" && (
                    <button className="mt-2 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                      Download & Submit
                    </button>
                  )}
                  {assignment.feedback && (
                    <p className="mt-2 text-sm text-gray-600 italic">
                      Feedback: {assignment.feedback}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Bell className="w-6 h-6 mr-2 text-purple-600" />
                Announcements
              </h3>
              <div className="space-y-3">
                <div className="border-l-4 border-blue-500 pl-4 py-2">
                  <p className="font-semibold">
                    Mid-term Exams Schedule Released
                  </p>
                  <p className="text-sm text-gray-600">
                    Check your exam timetable
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-4 py-2">
                  <p className="font-semibold">New Study Material Available</p>
                  <p className="text-sm text-gray-600">
                    DBMS Unit 4 notes uploaded
                  </p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4 py-2">
                  <p className="font-semibold">Placement Drive Next Week</p>
                  <p className="text-sm text-gray-600">Register by Friday</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition">
                  <Download className="w-6 h-6 text-blue-600 mb-2" />
                  <span className="text-sm font-medium">Download ID Card</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition">
                  <FileText className="w-6 h-6 text-green-600 mb-2" />
                  <span className="text-sm font-medium">View Transcript</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition">
                  <Upload className="w-6 h-6 text-purple-600 mb-2" />
                  <span className="text-sm font-medium">Upload Documents</span>
                </button>
                <button className="flex flex-col items-center justify-center p-4 border-2 border-gray-200 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition">
                  <Search className="w-6 h-6 text-orange-600 mb-2" />
                  <span className="text-sm font-medium">Library Search</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeacherDashboard: React.FC = () => {
  const [assignments, setAssignments] = useState([
    {
      id: "1",
      title: "Data Structures Assignment",
      subject: "DSA",
      submissions: 45,
      total: 60,
      graded: 30,
    },
    {
      id: "2",
      title: "DBMS Normalization",
      subject: "DBMS",
      submissions: 55,
      total: 60,
      graded: 55,
    },
  ]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Faculty Dashboard</h1>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Students</p>
                <p className="text-3xl font-bold text-blue-600">180</p>
              </div>
              <Users className="w-12 h-12 text-blue-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Assignments</p>
                <p className="text-3xl font-bold text-green-600">12</p>
              </div>
              <FileText className="w-12 h-12 text-green-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending Review</p>
                <p className="text-3xl font-bold text-orange-600">25</p>
              </div>
              <Clock className="w-12 h-12 text-orange-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Avg. Marks</p>
                <p className="text-3xl font-bold text-purple-600">82%</p>
              </div>
              <Award className="w-12 h-12 text-purple-600 opacity-20" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold">Assignments</h3>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2">
                <Upload className="w-4 h-4" />
                <span>Upload New</span>
              </button>
            </div>

            <div className="space-y-4">
              {assignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="border rounded-lg p-4 hover:shadow-md transition"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold text-lg">
                        {assignment.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {assignment.subject}
                      </p>
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      View Details →
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="bg-blue-50 rounded-lg p-3">
                      <p className="text-2xl font-bold text-blue-600">
                        {assignment.submissions}
                      </p>
                      <p className="text-xs text-gray-600">Submitted</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3">
                      <p className="text-2xl font-bold text-green-600">
                        {assignment.graded}
                      </p>
                      <p className="text-xs text-gray-600">Graded</p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-3">
                      <p className="text-2xl font-bold text-orange-600">
                        {assignment.submissions - assignment.graded}
                      </p>
                      <p className="text-xs text-gray-600">Pending</p>
                    </div>
                  </div>

                  <div className="mt-3 flex space-x-2">
                    <button className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition text-sm">
                      Grade Submissions
                    </button>
                    <button className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition text-sm">
                      Download All
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Recent Submissions</h3>
              <div className="space-y-3">
                {[
                  {
                    name: "Rahul Sharma",
                    assignment: "DSA Assignment",
                    time: "2 hrs ago",
                  },
                  {
                    name: "Priya Patel",
                    assignment: "DBMS Project",
                    time: "4 hrs ago",
                  },
                  {
                    name: "Amit Kumar",
                    assignment: "Web Dev Task",
                    time: "6 hrs ago",
                  },
                ].map((sub, idx) => (
                  <div
                    key={idx}
                    className="border-l-4 border-blue-500 pl-3 py-2"
                  >
                    <p className="font-semibold text-sm">{sub.name}</p>
                    <p className="text-xs text-gray-600">{sub.assignment}</p>
                    <p className="text-xs text-gray-500">{sub.time}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition text-sm">
                  Upload Study Material
                </button>
                <button className="w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition text-sm">
                  Create Announcement
                </button>
                <button className="w-full border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition text-sm">
                  View Attendance
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const [applications, setApplications] =
    useState<Application[]>(mockApplications);
  const [selectedDept, setSelectedDept] = useState("all");

  const handleApplicationAction = (
    id: string,
    action: "approved" | "rejected"
  ) => {
    setApplications(
      applications.map((app) =>
        app.id === id ? { ...app, status: action } : app
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Students</p>
                <p className="text-4xl font-bold">2,450</p>
              </div>
              <Users className="w-16 h-16 opacity-30" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-700 text-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Pending Apps</p>
                <p className="text-4xl font-bold">
                  {applications.filter((a) => a.status === "pending").length}
                </p>
              </div>
              <Clock className="w-16 h-16 opacity-30" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Faculty</p>
                <p className="text-4xl font-bold">156</p>
              </div>
              <GraduationCap className="w-16 h-16 opacity-30" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-500 to-orange-700 text-white rounded-lg p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-100 text-sm">Departments</p>
                <p className="text-4xl font-bold">8</p>
              </div>
              <BarChart3 className="w-16 h-16 opacity-30" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">Year-wise Admissions</h3>
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="px-3 py-1 border rounded-lg text-sm"
              >
                <option value="all">All Departments</option>
                <option value="cse">CSE</option>
                <option value="ece">ECE</option>
                <option value="mech">MECH</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={admissionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="admissions"
                  stroke="#3b82f6"
                  strokeWidth={2}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#10b981"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <TrendingUp className="w-4 h-4 inline mr-1" />
                <span className="font-semibold">Analysis:</span> 2024 saw a 4.1%
                increase from 2023
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-semibold mb-4">
              Department-wise Distribution
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 p-3 bg-purple-50 rounded-lg">
              <p className="text-sm text-purple-800">
                <UserCheck className="w-4 h-4 inline mr-1" />
                <span className="font-semibold">Top Performer:</span> CSE with
                120 students
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Drawback Analysis</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border-l-4 border-red-500 pl-4 py-3">
              <p className="font-semibold text-red-700">2022 Admission Drop</p>
              <p className="text-sm text-gray-600">
                16% decrease due to increased competition from nearby colleges
              </p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4 py-3">
              <p className="font-semibold text-orange-700">
                Low Publicity Impact
              </p>
              <p className="text-sm text-gray-600">
                Need to enhance marketing in tier-2 cities
              </p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4 py-3">
              <p className="font-semibold text-yellow-700">
                Fee Structure Feedback
              </p>
              <p className="text-sm text-gray-600">
                Consider scholarship programs for meritorious students
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Pending Applications</h3>
            <div className="flex space-x-2">
              <button className="text-sm px-3 py-1 border rounded-lg hover:bg-gray-50">
                Export PDF
              </button>
              <button className="text-sm px-3 py-1 border rounded-lg hover:bg-gray-50">
                Export Excel
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    Course
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    Branch
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm">{app.name}</td>
                    <td className="px-4 py-3 text-sm">{app.email}</td>
                    <td className="px-4 py-3 text-sm">{app.course}</td>
                    <td className="px-4 py-3 text-sm">{app.branch}</td>
                    <td className="px-4 py-3">
                      {app.status === "pending" && (
                        <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-semibold">
                          Pending
                        </span>
                      )}
                      {app.status === "approved" && (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                          Approved
                        </span>
                      )}
                      {app.status === "rejected" && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                          Rejected
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {app.status === "pending" && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() =>
                              handleApplicationAction(app.id, "approved")
                            }
                            className="text-green-600 hover:text-green-800"
                            title="Approve"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() =>
                              handleApplicationAction(app.id, "rejected")
                            }
                            className="text-red-600 hover:text-red-800"
                            title="Reject"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

const Chatbot: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: "Hello! How can I help you today? Ask me about admissions, courses, or any college-related queries.",
    },
  ]);
  const [input, setInput] = useState("");

  const quickQuestions = [
    "Admission process?",
    "Required documents?",
    "Fee structure?",
    "Important dates?",
  ];

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages([...messages, { role: "user", text: input }]);

    setTimeout(() => {
      const botResponse = getBotResponse(input);
      setMessages((prev) => [...prev, { role: "bot", text: botResponse }]);
    }, 500);

    setInput("");
  };

  const getBotResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes("admission") || lowerQuery.includes("apply")) {
      return "To apply for admission: 1) Visit the application form, 2) Fill in your details, 3) Upload required documents (TC, Marksheets, Photo, ID Proof), 4) Submit and track your application status.";
    } else if (lowerQuery.includes("document")) {
      return "Required documents: Transfer Certificate, 10th & 12th Marksheets, Passport Photo, ID Proof (Aadhar/PAN), and Entrance Exam scorecard (if applicable).";
    } else if (lowerQuery.includes("fee")) {
      return "Fee structure varies by course and quota. B.Tech: CET ₹80,000/year, Management ₹1,50,000/year. Contact admissions for detailed fee breakdown.";
    } else if (lowerQuery.includes("date")) {
      return "Important dates: Applications open Jan 1st, Last date Feb 28th, Entrance exams in March, Results in April, Classes begin in August.";
    }
    return "I can help you with admission process, required documents, fee structure, and important dates. Please ask your question!";
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed bottom-4 right-4 w-96 bg-white rounded-lg shadow-2xl z-50 flex flex-col"
      style={{ height: "500px" }}
    >
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-4 rounded-t-lg flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-6 h-6" />
          <span className="font-semibold">College Assistant</span>
        </div>
        <button onClick={onClose} className="hover:bg-blue-700 rounded p-1">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 border-t">
        <div className="flex flex-wrap gap-2 mb-2">
          {quickQuestions.map((q, idx) => (
            <button
              key={idx}
              onClick={() => setInput(q)}
              className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100"
            >
              {q}
            </button>
          ))}
        </div>
        <div className="flex space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your question..."
            className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
          <button
            onClick={handleSend}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<
    "landing" | "login" | "apply" | "dashboard"
  >("landing");
  const [user, setUser] = useState<User | null>(null);
  const [chatbotOpen, setChatbotOpen] = useState(false);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage("landing");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={handleLogout} />

      {currentPage === "landing" && <LandingPage onNavigate={setCurrentPage} />}
      {currentPage === "login" && (
        <LoginPage
          onLogin={handleLogin}
          onBack={() => setCurrentPage("landing")}
        />
      )}
      {currentPage === "apply" && (
        <ApplicationForm onBack={() => setCurrentPage("landing")} />
      )}
      {currentPage === "dashboard" && user && (
        <>
          {user.role === "student" && <StudentDashboard />}
          {user.role === "teacher" && <TeacherDashboard />}
          {user.role === "admin" && <AdminDashboard />}
        </>
      )}

      <button
        onClick={() => setChatbotOpen(!chatbotOpen)}
        className="fixed bottom-4 right-4 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition z-40"
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      <Chatbot isOpen={chatbotOpen} onClose={() => setChatbotOpen(false)} />
    </div>
  );
};

export default App;
