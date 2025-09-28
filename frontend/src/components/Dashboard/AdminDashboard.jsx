import React from "react";
import {
  Users,
  BookOpen,
  UserCheck,
  DollarSign,
  AlertCircle,
  Calendar,
  FileText,
} from "lucide-react";
import {
  mockAttendance,
  mockFees,
  mockExams,
  mockLeaveRequests,
} from "../../data/mockData";

function AdminDashboard() {
  const totalStudents = 1250;
  const totalFaculty = 85;
  const todayAttendance = 89.5;
  const pendingFees = mockFees.filter((f) => f.status === "pending").length;
  const upcomingExams = mockExams.filter(
    (e) => e.status === "scheduled"
  ).length;
  const pendingLeaves = mockLeaveRequests.filter(
    (l) => l.status === "pending"
  ).length;

  const stats = [
    {
      title: "Total Students",
      value: totalStudents.toLocaleString(),
      icon: Users,
      color: "bg-blue-500",
      change: "+5.2%",
      changeType: "positive",
    },
    {
      title: "Faculty Members",
      value: totalFaculty.toString(),
      icon: BookOpen,
      color: "bg-green-500",
      change: "+2.1%",
      changeType: "positive",
    },
    {
      title: "Today's Attendance",
      value: `${todayAttendance}%`,
      icon: UserCheck,
      color: "bg-purple-500",
      change: "-1.2%",
      changeType: "negative",
    },
    {
      title: "Pending Fees",
      value: `$${(pendingFees * 5000).toLocaleString()}`,
      icon: DollarSign,
      color: "bg-orange-500",
      change: "+12.5%",
      changeType: "negative",
    },
  ];

  const quickActions = [
    {
      title: "Upcoming Exams",
      value: upcomingExams,
      description: "Exams scheduled this week",
      icon: FileText,
      color: "text-blue-600",
    },
    {
      title: "Pending Leave Requests",
      value: pendingLeaves,
      description: "Require approval",
      icon: Calendar,
      color: "text-orange-600",
    },
    {
      title: "Low Attendance Alert",
      value: 23,
      description: "Students below 75%",
      icon: AlertCircle,
      color: "text-red-600",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">
          Overview of your institution's performance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span
                  className={`text-sm font-medium ${
                    stat.changeType === "positive"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {stat.change}
                </span>
                <span className="text-sm text-gray-500 ml-2">
                  vs last month
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-lg bg-gray-50 ${action.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {action.value}
                  </p>
                  <p className="text-sm font-medium text-gray-900">
                    {action.title}
                  </p>
                  <p className="text-sm text-gray-500">{action.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Activities
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
              <p className="text-sm text-gray-600">
                New student registration: John Doe
              </p>
              <span className="text-xs text-gray-400">2 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="h-2 w-2 bg-green-500 rounded-full"></div>
              <p className="text-sm text-gray-600">
                Fee payment received: $5,000
              </p>
              <span className="text-xs text-gray-400">4 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="h-2 w-2 bg-orange-500 rounded-full"></div>
              <p className="text-sm text-gray-600">
                Leave request submitted by Dr. Smith
              </p>
              <span className="text-xs text-gray-400">6 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
              <p className="text-sm text-gray-600">
                Exam schedule updated for CS Department
              </p>
              <span className="text-xs text-gray-400">1 day ago</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            System Health
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Server Status</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                Online
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Database</span>
              <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                Healthy
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Backup Status</span>
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                In Progress
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Last Backup</span>
              <span className="text-sm text-gray-500">2 hours ago</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
