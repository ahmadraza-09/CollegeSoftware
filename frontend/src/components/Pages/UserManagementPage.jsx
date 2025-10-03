import React, { useState } from "react";
import {
  UserPlus,
  Edit,
  Trash2,
  GraduationCap,
  Briefcase,
  Shield,
  CheckCircle,
  XCircle,
  Users,
} from "lucide-react";

const UserManagementPage = () => {
  const [activeTab, setActiveTab] = useState("Students");

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul.sharma@college.edu",
      role: "Student",
      department: "CSE",
      status: "Active",
    },
    {
      id: 2,
      name: "Priya Verma",
      email: "priya.verma@college.edu",
      role: "Faculty",
      department: "IT",
      status: "Inactive",
    },
    {
      id: 3,
      name: "Aman Singh",
      email: "aman.singh@college.edu",
      role: "Student",
      department: "ECE",
      status: "Active",
    },
    {
      id: 4,
      name: "Admin User",
      email: "admin@college.edu",
      role: "Admin",
      department: "Management",
      status: "Active",
    },
  ]);

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const handleEdit = (id) => {
    alert(`Edit user with ID: ${id}`);
  };

  const filteredUsers = users.filter(
    (user) => user.role === activeTab.slice(0, -1)
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold flex items-center gap-2">
          <Users /> User Management
        </h1>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition">
          <UserPlus className="w-5 h-5" /> Add {activeTab.slice(0, -1)}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        {["Students", "Faculty", "Admins"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium transition flex items-center gap-2 ${
              activeTab === tab
                ? "bg-blue-600 text-white shadow"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {tab === "Students" && <GraduationCap className="w-5 h-5" />}
            {tab === "Faculty" && <Briefcase className="w-5 h-5" />}
            {tab === "Admins" && <Shield className="w-5 h-5" />}
            {tab}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="px-4 py-3 border text-left">Name</th>
              <th className="px-4 py-3 border text-left">Email</th>
              <th className="px-4 py-3 border text-center">Role</th>
              <th className="px-4 py-3 border text-center">Department</th>
              <th className="px-4 py-3 border text-center">Status</th>
              <th className="px-4 py-3 border text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50 transition duration-200"
                >
                  {/* Name */}
                  <td className="px-4 py-3 border font-medium">{user.name}</td>

                  {/* Email */}
                  <td className="px-4 py-3 border">{user.email}</td>

                  {/* Role */}
                  <td className="px-4 py-3 border text-center">
                    <span
                      className={`flex items-center justify-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${
                        user.role === "Faculty"
                          ? "bg-blue-100 text-blue-700"
                          : user.role === "Admin"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {user.role === "Faculty" && (
                        <Briefcase className="w-4 h-4" />
                      )}
                      {user.role === "Student" && (
                        <GraduationCap className="w-4 h-4" />
                      )}
                      {user.role === "Admin" && <Shield className="w-4 h-4" />}
                      {user.role}
                    </span>
                  </td>

                  {/* Department */}
                  <td className="px-4 py-3 border text-center">
                    {user.department}
                  </td>

                  {/* Status */}
                  <td className="px-4 py-3 border text-center">
                    {user.status === "Active" ? (
                      <span className="flex items-center justify-center gap-1 text-green-600 font-medium">
                        <CheckCircle className="w-5 h-5" /> Active
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-1 text-red-600 font-medium">
                        <XCircle className="w-5 h-5" /> Inactive
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3 border text-center">
                    <div className="flex items-center justify-center gap-3">
                      <button
                        onClick={() => handleEdit(user.id)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-6 text-gray-500 italic"
                >
                  No {activeTab} found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagementPage;
