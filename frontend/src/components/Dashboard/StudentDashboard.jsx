import React from "react";
import {
  Calendar,
  BookOpen,
  CheckCircle,
  DollarSign,
  Clock,
  AlertTriangle,
  TrendingUp,
  FileText,
} from "lucide-react";
import {
  mockTimetable,
  mockAttendance,
  mockFees,
  mockExams,
  mockResults,
} from "../../data/mockData";

const StudentDashboard = () => {
  const currentUser = { id: "3", name: "Alice Johnson" }; // Mock current user

  const todayClasses = mockTimetable.filter((t) => {
    const today = new Date().getDay();
    return t.dayOfWeek === today;
  });

  const myAttendance = mockAttendance.filter(
    (a) => a.studentId === currentUser.id
  );
  const attendanceRate =
    myAttendance.length > 0
      ? (myAttendance.filter((a) => a.status === "present").length /
          myAttendance.length) *
        100
      : 0;

  const myFees = mockFees.filter((f) => f.studentId === currentUser.id);
  const pendingFees = myFees.filter((f) => f.status === "pending").length;
  const upcomingExams = mockExams.filter(
    (e) => e.status === "scheduled"
  ).length;

  const myResults = mockResults.filter((r) => r.studentId === currentUser.id);
  const averageGrade =
    myResults.length > 0
      ? myResults.reduce((sum, r) => sum + r.percentage, 0) / myResults.length
      : 0;

  const stats = [
    {
      title: "Attendance Rate",
      value: `${attendanceRate.toFixed(1)}%`,
      icon: CheckCircle,
      color: attendanceRate >= 75 ? "bg-green-500" : "bg-red-500",
      status: attendanceRate >= 75 ? "good" : "warning",
    },
    {
      title: "Average Grade",
      value: averageGrade > 0 ? `${averageGrade.toFixed(1)}%` : "N/A",
      icon: TrendingUp,
      color:
        averageGrade >= 80
          ? "bg-blue-500"
          : averageGrade >= 60
          ? "bg-yellow-500"
          : "bg-red-500",
    },
    {
      title: "Pending Fees",
      value: `$${myFees
        .filter((f) => f.status === "pending")
        .reduce((sum, f) => sum + f.amount, 0)
        .toLocaleString()}`,
      icon: DollarSign,
      color: pendingFees > 0 ? "bg-orange-500" : "bg-green-500",
    },
    {
      title: "Upcoming Exams",
      value: upcomingExams.toString(),
      icon: FileText,
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Student Dashboard
        </h1>
        <p className="text-gray-600">
          Welcome back, {currentUser.name}! Here's your academic overview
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
              {stat.status === "warning" && (
                <div className="mt-2 flex items-center text-red-600">
                  <AlertTriangle className="h-4 w-4 mr-1" />
                  <span className="text-xs">Below required 75%</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Today's Schedule and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-blue-500" />
            Today's Classes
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
                      {class_.facultyName} • Room: {class_.roomNumber}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {class_.startTime} - {class_.endTime}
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
              <span className="font-medium text-blue-600">View Attendance</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
              <FileText className="h-5 w-5 text-green-600" />
              <span className="font-medium text-green-600">Check Results</span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
              <Calendar className="h-5 w-5 text-purple-600" />
              <span className="font-medium text-purple-600">
                Apply for Leave
              </span>
            </button>
            <button className="w-full flex items-center space-x-3 p-3 text-left bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
              <DollarSign className="h-5 w-5 text-orange-600" />
              <span className="font-medium text-orange-600">Pay Fees</span>
            </button>
          </div>
        </div>
      </div>

      {/* Academic Performance and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Results
          </h3>
          {myResults.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              No results available yet
            </p>
          ) : (
            <div className="space-y-4">
              {myResults.map((result) => (
                <div
                  key={result.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <h4 className="font-medium text-gray-900">
                      {result.examName}
                    </h4>
                    <p className="text-sm text-gray-500">
                      Grade: {result.grade}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">
                      {result.percentage}%
                    </p>
                    <p className="text-sm text-gray-500">
                      {result.marksObtained}/{result.totalMarks}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-orange-500" />
            Important Alerts
          </h3>
          <div className="space-y-3">
            {attendanceRate < 75 && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm font-medium text-red-800">
                  Low Attendance Warning
                </p>
                <p className="text-xs text-red-600">
                  Your attendance is {attendanceRate.toFixed(1)}%. Minimum
                  required: 75%
                </p>
              </div>
            )}
            {pendingFees > 0 && (
              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm font-medium text-yellow-800">
                  Pending Fee Payment
                </p>
                <p className="text-xs text-yellow-600">
                  You have {pendingFees} pending fee(s)
                </p>
              </div>
            )}
            {upcomingExams > 0 && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm font-medium text-blue-800">
                  Upcoming Exams
                </p>
                <p className="text-xs text-blue-600">
                  {upcomingExams} exam(s) scheduled this month
                </p>
              </div>
            )}
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm font-medium text-green-800">
                Library Books
              </p>
              <p className="text-xs text-green-600">
                1 book due for return on Dec 15
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
