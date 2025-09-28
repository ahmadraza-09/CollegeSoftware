import React from "react";
import {
  Home,
  Users,
  Calendar,
  BookOpen,
  FileText,
  DollarSign,
  Book,
  Bell,
  ClipboardList,
  UserCheck,
  Settings,
  BarChart3,
  Briefcase,
} from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

const Sidebar = ({ currentPage, onPageChange, isOpen }) => {
  const { user } = useAuth();

  const getMenuItems = () => {
    const commonItems = [
      { id: "dashboard", label: "Dashboard", icon: Home },
      { id: "profile", label: "Profile", icon: Users },
      { id: "notifications", label: "Notifications", icon: Bell },
    ];

    const roleSpecificItems = {
      admin: [
        { id: "users", label: "User Management", icon: Users },
        { id: "courses", label: "Courses", icon: BookOpen },
        { id: "attendance", label: "Attendance", icon: UserCheck },
        { id: "exams", label: "Exams & Results", icon: FileText },
        { id: "fees", label: "Fee Management", icon: DollarSign },
        { id: "library", label: "Library", icon: Book },
        { id: "assets", label: "Assets", icon: Briefcase },
        { id: "leave", label: "Leave Management", icon: ClipboardList },
        { id: "reports", label: "Reports", icon: BarChart3 },
        { id: "settings", label: "Settings", icon: Settings },
      ],
      faculty: [
        { id: "timetable", label: "My Schedule", icon: Calendar },
        { id: "attendance", label: "Attendance", icon: UserCheck },
        { id: "exams", label: "Exams & Results", icon: FileText },
        { id: "library", label: "Library", icon: Book },
        { id: "leave", label: "Leave Requests", icon: ClipboardList },
        { id: "reports", label: "Reports", icon: BarChart3 },
      ],
      student: [
        { id: "timetable", label: "My Schedule", icon: Calendar },
        { id: "attendance", label: "My Attendance", icon: UserCheck },
        { id: "exams", label: "Exams & Results", icon: FileText },
        { id: "fees", label: "Fee Status", icon: DollarSign },
        { id: "library", label: "Library", icon: Book },
        { id: "leave", label: "Leave Application", icon: ClipboardList },
      ],
    };

    return [
      ...commonItems,
      ...(roleSpecificItems[user?.role || "student"] || []),
    ];
  };

  const menuItems = getMenuItems();

  return (
    <aside
      className={`
      fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out
      lg:translate-x-0 lg:static lg:inset-0
      ${isOpen ? "translate-x-0" : "-translate-x-full"}
    `}
    >
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">EduCampus</h2>
          <p className="text-sm text-gray-500 mt-1 capitalize">
            {user?.role} Portal
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => onPageChange(item.id)}
                    className={`
                      w-full flex items-center space-x-3 px-4 py-3 text-left rounded-lg transition-colors
                      ${
                        isActive
                          ? "bg-blue-50 text-blue-600 border-r-2 border-blue-600"
                          : "text-gray-700 hover:bg-gray-50"
                      }
                    `}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
