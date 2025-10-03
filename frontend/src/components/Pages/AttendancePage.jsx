import React, { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import {
  mockStudents,
  mockAttendance,
  mockSubjects,
  mockBatches,
} from "../../data/mockData";

const AttendancePage = () => {
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState("view"); // 'mark' | 'view'
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedBatch, setSelectedBatch] = useState("");

  // Filter students for marking attendance
  const filteredStudents = mockStudents.filter((student) => {
    const matchesBatch = !selectedBatch || student.batchId === selectedBatch;
    const matchesSubject =
      !selectedSubject || student.subjects.includes(selectedSubject);
    return matchesBatch && matchesSubject;
  });

  // Filter attendance records for viewing
  const filteredAttendance = mockAttendance.filter((record) => {
    const matchesDate = !selectedDate || record.date === selectedDate;
    const matchesSubject =
      !selectedSubject || record.subjectId === selectedSubject;
    const matchesBatch = !selectedBatch || record.batchId === selectedBatch;
    return matchesDate && matchesSubject && matchesBatch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case "present":
        return "text-green-600 bg-green-50 border-green-200";
      case "absent":
        return "text-red-600 bg-red-50 border-red-200";
      case "late":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  const [attendanceStatus, setAttendanceStatus] = useState(
    filteredStudents.reduce((acc, student) => {
      acc[student.id] = ""; // initial empty status
      return acc;
    }, {})
  );

  // Update status function
  const handleStatusChange = (studentId, status) => {
    setAttendanceStatus((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Attendance Management
          </h1>
          <p className="text-gray-600">
            {user?.role === "student"
              ? "View your attendance records and track your progress"
              : "Track and manage student attendance"}
          </p>
        </div>

        {user?.role !== "student" && (
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode("view")}
              className={`px-4 py-2 rounded-lg font-medium ${
                viewMode === "view"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              View Records
            </button>
            <button
              onClick={() => setViewMode("mark")}
              className={`px-4 py-2 rounded-lg font-medium ${
                viewMode === "mark"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Mark Attendance
            </button>
          </div>
        )}
      </div>

      {/* MARK ATTENDANCE */}

      {viewMode === "mark" && (
        <>
          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Select Students
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">All Subjects</option>
                {mockSubjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">All Batches</option>
                {mockBatches.map((batch) => (
                  <option key={batch.id} value={batch.id}>
                    {batch.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </>
      )}

      {viewMode === "mark" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Mark Attendance
          </h3>
          {filteredStudents.length === 0 ? (
            <p className="text-gray-500">No students found.</p>
          ) : (
            <>
              <ul className="divide-y divide-gray-200 mb-4">
                {filteredStudents.map((student) => (
                  <li
                    key={student.id}
                    className="flex justify-between items-center py-2"
                  >
                    <span>{student.name}</span>
                    <div className="space-x-2">
                      <button
                        onClick={() =>
                          handleStatusChange(student.id, "present")
                        }
                        className={`px-3 py-1 rounded-lg text-sm ${
                          attendanceStatus[student.id] === "present"
                            ? "bg-green-600 text-white"
                            : "bg-green-100 text-green-600"
                        }`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => handleStatusChange(student.id, "absent")}
                        className={`px-3 py-1 rounded-lg text-sm ${
                          attendanceStatus[student.id] === "absent"
                            ? "bg-red-600 text-white"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        Absent
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <button
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                onClick={() => console.log(attendanceStatus)}
              >
                Submit Attendance
              </button>
            </>
          )}
        </div>
      )}

      {/* VIEW RECORDS */}
      {viewMode === "view" && (
        <>
          {/* Filters */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Filters
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              />
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">All Subjects</option>
                {mockSubjects.map((subject) => (
                  <option key={subject.id} value={subject.id}>
                    {subject.name}
                  </option>
                ))}
              </select>
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="">All Batches</option>
                {mockBatches.map((batch) => (
                  <option key={batch.id} value={batch.id}>
                    {batch.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Attendance Records */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Attendance Records
            </h3>
            {filteredAttendance.length === 0 ? (
              <p className="text-gray-500">No attendance records found.</p>
            ) : (
              <ul className="divide-y divide-gray-200">
                {filteredAttendance.map((record) => (
                  <li key={record.id} className="flex justify-between py-2">
                    <span>{record.studentName}</span>
                    <span
                      className={`px-2 py-1 rounded-full border ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {record.status.charAt(0).toUpperCase() +
                        record.status.slice(1)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AttendancePage;
