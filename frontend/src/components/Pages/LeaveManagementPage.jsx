import React, { useState } from "react";
import { Search, CheckCircle, XCircle, Clock, Users } from "lucide-react";

const LeaveManagementPage = () => {
  const [leaveRequests, setLeaveRequests] = useState([
    {
      id: 1,
      studentName: "Rahul Sharma",
      rollNo: "20BCS101",
      department: "CSE",
      from: "2025-10-05",
      to: "2025-10-07",
      reason: "Medical",
      status: "Pending",
    },
    {
      id: 2,
      studentName: "Priya Verma",
      rollNo: "20BCS102",
      department: "IT",
      from: "2025-10-10",
      to: "2025-10-12",
      reason: "Family Function",
      status: "Approved",
    },
    {
      id: 3,
      studentName: "Aman Singh",
      rollNo: "20BCS103",
      department: "ECE",
      from: "2025-10-08",
      to: "2025-10-09",
      reason: "Festival",
      status: "Rejected",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const handleStatusChange = (id, newStatus) => {
    setLeaveRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: newStatus } : req))
    );
  };

  const filteredRequests = leaveRequests.filter((req) => {
    const matchesSearch =
      req.studentName.toLowerCase().includes(search.toLowerCase()) ||
      req.rollNo.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" ? true : req.status === filter;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: leaveRequests.length,
    approved: leaveRequests.filter((r) => r.status === "Approved").length,
    rejected: leaveRequests.filter((r) => r.status === "Rejected").length,
    pending: leaveRequests.filter((r) => r.status === "Pending").length,
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6 flex items-center gap-2">
        <Users className="w-6 h-6 text-blue-600" /> Leave Management
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-100 p-4 rounded-lg shadow flex flex-col items-center">
          <Users className="w-6 h-6 text-blue-700 mb-2" />
          <h2 className="text-xl font-bold text-blue-700">{stats.total}</h2>
          <p className="text-gray-600">Total Requests</p>
        </div>
        <div className="bg-green-100 p-4 rounded-lg shadow flex flex-col items-center">
          <CheckCircle className="w-6 h-6 text-green-700 mb-2" />
          <h2 className="text-xl font-bold text-green-700">{stats.approved}</h2>
          <p className="text-gray-600">Approved</p>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg shadow flex flex-col items-center">
          <Clock className="w-6 h-6 text-yellow-700 mb-2" />
          <h2 className="text-xl font-bold text-yellow-700">{stats.pending}</h2>
          <p className="text-gray-600">Pending</p>
        </div>
        <div className="bg-red-100 p-4 rounded-lg shadow flex flex-col items-center">
          <XCircle className="w-6 h-6 text-red-700 mb-2" />
          <h2 className="text-xl font-bold text-red-700">{stats.rejected}</h2>
          <p className="text-gray-600">Rejected</p>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3">
        <div className="relative w-full md:w-1/3">
          <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name or roll no..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 p-2 border rounded-lg"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="p-2 border rounded-lg"
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {/* Leave Requests Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100 text-gray-700 uppercase text-sm">
            <tr>
              <th className="px-4 py-3 border">Student</th>
              <th className="px-4 py-3 border">Roll No</th>
              <th className="px-4 py-3 border">Department</th>
              <th className="px-4 py-3 border">From</th>
              <th className="px-4 py-3 border">To</th>
              <th className="px-4 py-3 border">Reason</th>
              <th className="px-4 py-3 border">Status</th>
              <th className="px-4 py-3 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.length > 0 ? (
              filteredRequests.map((req) => (
                <tr
                  key={req.id}
                  className="hover:bg-gray-50 transition duration-150"
                >
                  <td className="px-4 py-3 border font-medium">
                    {req.studentName}
                  </td>
                  <td className="px-4 py-3 border">{req.rollNo}</td>
                  <td className="px-4 py-3 border">{req.department}</td>
                  <td className="px-4 py-3 border">{req.from}</td>
                  <td className="px-4 py-3 border">{req.to}</td>
                  <td className="px-4 py-3 border">{req.reason}</td>
                  <td className="px-4 py-3 border">
                    <span
                      className={`flex items-center gap-1 px-2 py-1 rounded text-sm w-fit ${
                        req.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : req.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {req.status === "Pending" && (
                        <Clock className="w-4 h-4" />
                      )}
                      {req.status === "Approved" && (
                        <CheckCircle className="w-4 h-4" />
                      )}
                      {req.status === "Rejected" && (
                        <XCircle className="w-4 h-4" />
                      )}
                      {req.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 border">
                    {req.status === "Pending" ? (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleStatusChange(req.id, "Approved")}
                          className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusChange(req.id, "Rejected")}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span className="text-gray-500 text-sm italic">
                        No Actions
                      </span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="8"
                  className="text-center py-4 text-gray-500 italic"
                >
                  No leave requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaveManagementPage;
