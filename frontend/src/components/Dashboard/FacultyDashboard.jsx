import React from "react";
import {
  Calendar,
  Users,
  BookOpen,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  TrendingUp,
} from "lucide-react";
import { mockTimetable, mockAttendance, mockExams } from "../../data/mockData";

const FacultyDashboard = () => {
  const todayClasses = mockTimetable.filter((t) => {
    const today = new Date().getDay();
    return t.dayOfWeek === today;
  });

  const totalStudents = 156;
  const todayAttendance = 87.5;
  const upcomingExams = mockExams.filter(
    (e) => e.status === "scheduled"
  ).length;
  const pendingGrading = 12;

  const stats = [
    {
      title: "My Students",
      value: totalStudents.toString(),
      icon: Users,
      color: "bg-blue-500",
    },
    {
      title: "Today's Classes",
      value: todayClasses.length.toString(),
      icon: BookOpen,
      color: "bg-green-500",
    },
    {
      title: "Attendance Rate",
      value: `${todayAttendance}%`,
      icon: CheckCircle,
      color: "bg-purple-500",
    },
    {
      title: "Pending Grading",
      value: pendingGrading.toString(),
      icon: FileText,
      color: "bg-orange-500",
    },
  ];

  const getDayName = (dayNumber) => {
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    return days[dayNumber];
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Faculty Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome back! Here's your teaching overview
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
            </div>
          );
        })}
      </div>

      {/* Today's Schedule and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-blue-500" />
            Today's Schedule
          </h3>
          {todayClasses.length === 0 ? (
            <div className="text-center py-8">
              <Clock className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No classes scheduled for today</p>
            </div>
          ) : (
            <div className="space-y-4">
              {todayClasses.map((class_) => (
                <div
                  key={class_.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {class_.subjectName}
                    </h4>
                    <p className="text-sm text-gray-500">
                      Room: {class_.roomNumber}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {class_.startTime} - {class_.endTime}
                    </p>
                    <p className="text-xs text-gray-500">
                      {getDayName(class_.dayOfWeek)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="space-y-3">
            <button className="w-full flex items-center space-x-3 p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
              <CheckCircle className="h-5 w-5 text-blue-600" />
              <span className="font-medium text-blue-600">Mark Attendance</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <FileText className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-600">
                Grade Assignments
              </span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <Calendar className="h-5 w-5 text-purple-600" />
              <span className="font-medium text-purple-600">Schedule Exam</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 text-left bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              <span className="font-medium text-orange-600">View Reports</span>
            </button>
          </div>
        </div>
      </div>

      {/* Recent Activities and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Activities
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
              <p className="text-sm text-gray-600">
                Attendance marked for CS201
              </p>
              <span className="text-xs text-gray-400">2 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="h-2 w-2 bg-green-500 rounded-full"></div>
              <p className="text-sm text-gray-600">
                Assignment grades published
              </p>
              <span className="text-xs text-gray-400">5 hours ago</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
              <p className="text-sm text-gray-600">
                New exam scheduled for next week
              </p>
              <span className="text-xs text-gray-400">1 day ago</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertCircle className="h-5 w-5 mr-2 text-orange-500" />
            Alerts & Reminders
          </h3>
          <div className="space-y-3">
            <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm font-medium text-yellow-800">
                Grade Submission Due
              </p>
              <p className="text-xs text-yellow-600">
                Submit midterm grades by Dec 18
              </p>
            </div>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-medium text-blue-800">
                Faculty Meeting
              </p>
              <p className="text-xs text-blue-600">
                Department meeting tomorrow at 2 PM
              </p>
            </div>
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm font-medium text-red-800">
                Low Attendance Alert
              </p>
              <p className="text-xs text-red-600">
                5 students below 75% attendance
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
