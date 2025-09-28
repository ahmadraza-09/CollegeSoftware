import React, { useState } from "react";
import { Calendar, Clock, MapPin, User, BookOpen, Filter } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { mockTimetable, mockBatches } from "../../data/mockData";

const TimetablePage = () => {
  const { user } = useAuth();
  const [selectedBatch, setSelectedBatch] = useState("");
  const [currentWeek, setCurrentWeek] = useState(new Date());

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];
  const dayNumbers = [1, 2, 3, 4, 5, 6]; // Corresponding to dayOfWeek in data

  const filteredTimetable = mockTimetable.filter((entry) => {
    if (user?.role === "student" && user.batchId) {
      return entry.batchId === user.batchId;
    }
    if (user?.role === "faculty") {
      return entry.facultyId === user.id;
    }
    if (selectedBatch) {
      return entry.batchId === selectedBatch;
    }
    return true;
  });

  const getClassesForDay = (dayNumber) => {
    return filteredTimetable
      .filter((entry) => entry.dayOfWeek === dayNumber)
      .sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  const getTimeSlots = () => {
    const slots = new Set();
    filteredTimetable.forEach((entry) => {
      slots.add(entry.startTime);
    });
    return Array.from(slots).sort();
  };

  const timeSlots = getTimeSlots();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            {user?.role === "student"
              ? "My Schedule"
              : user?.role === "faculty"
              ? "My Teaching Schedule"
              : "Timetable Management"}
          </h1>
          <p className="text-gray-600">
            {user?.role === "student"
              ? "View your class schedule and upcoming sessions"
              : user?.role === "faculty"
              ? "Manage your teaching schedule and class timings"
              : "Manage institutional timetables and schedules"}
          </p>
        </div>

        {user?.role === "admin" && (
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            Create New Schedule
          </button>
        )}
      </div>

      {/* Filters - only show for admin */}
      {user?.role === "admin" && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center space-x-4 mb-4">
            <Filter className="h-5 w-5 text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Batch/Class
              </label>
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
        </div>
      )}

      {/* Weekly View */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <Calendar className="h-5 w-5 mr-2 text-blue-500" />
              Weekly Schedule
            </h3>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => {
                  const newWeek = new Date(currentWeek);
                  newWeek.setDate(currentWeek.getDate() - 7);
                  setCurrentWeek(newWeek);
                }}
                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                Previous Week
              </button>
              <span className="text-sm text-gray-600">
                Week of {currentWeek.toLocaleDateString()}
              </span>
              <button
                onClick={() => {
                  const newWeek = new Date(currentWeek);
                  newWeek.setDate(currentWeek.getDate() + 7);
                  setCurrentWeek(newWeek);
                }}
                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
              >
                Next Week
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="grid grid-cols-7 min-w-full">
            {/* Time column header */}
            <div className="bg-gray-50 border-r border-gray-200 p-4 font-medium text-gray-700">
              Time
            </div>

            {/* Day headers */}
            {days.map((day, index) => (
              <div
                key={day}
                className="bg-gray-50 border-r border-gray-200 p-4 text-center"
              >
                <div className="font-medium text-gray-900">{day}</div>
                <div className="text-sm text-gray-500">
                  {new Date(
                    currentWeek.getTime() + index * 24 * 60 * 60 * 1000
                  ).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </div>
              </div>
            ))}

            {/* Time slots */}
            {timeSlots.map((timeSlot) => (
              <React.Fragment key={timeSlot}>
                {/* Time label */}
                <div className="border-r border-b border-gray-200 p-4 text-sm font-medium text-gray-700 bg-gray-50">
                  {timeSlot}
                </div>

                {/* Classes for each day */}
                {dayNumbers.map((dayNumber) => {
                  const dayClasses = getClassesForDay(dayNumber).filter(
                    (c) => c.startTime === timeSlot
                  );

                  return (
                    <div
                      key={`${timeSlot}-${dayNumber}`}
                      className="border-r border-b border-gray-200 p-2 min-h-[80px]"
                    >
                      {dayClasses.map((classEntry) => (
                        <div
                          key={classEntry.id}
                          className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2 hover:bg-blue-100 transition-colors cursor-pointer"
                        >
                          <div className="font-medium text-blue-900 text-sm mb-1">
                            {classEntry.subjectName}
                          </div>
                          <div className="text-xs text-blue-700 space-y-1">
                            <div className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              {classEntry.startTime} - {classEntry.endTime}
                            </div>
                            <div className="flex items-center">
                              <MapPin className="h-3 w-3 mr-1" />
                              {classEntry.roomNumber}
                            </div>
                            <div className="flex items-center">
                              <User className="h-3 w-3 mr-1" />
                              {classEntry.facultyName}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* Today's Classes - Quick View */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <BookOpen className="h-5 w-5 mr-2 text-green-500" />
          Today's Classes
        </h3>

        {(() => {
          const today = new Date().getDay();
          const todayClasses = getClassesForDay(today);

          if (todayClasses.length === 0) {
            return (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">No classes scheduled for today</p>
              </div>
            );
          }

          return (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {todayClasses.map((classEntry) => (
                <div
                  key={classEntry.id}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <h4 className="font-medium text-gray-900 mb-2">
                    {classEntry.subjectName}
                  </h4>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-blue-500" />
                      {classEntry.startTime} - {classEntry.endTime}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-green-500" />
                      {classEntry.roomNumber}
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-2 text-purple-500" />
                      {classEntry.facultyName}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          );
        })()}
      </div>
    </div>
  );
};

export default TimetablePage;
