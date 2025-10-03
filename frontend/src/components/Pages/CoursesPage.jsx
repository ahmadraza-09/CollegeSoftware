import React, { useState } from "react";
import {
  BookOpen,
  Code,
  Briefcase,
  Palette,
  Database,
  Users,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

const categories = [
  {
    name: "Computer Science",
    icon: <Code className="w-6 h-6 text-blue-500" />,
  },
  {
    name: "Management",
    icon: <Briefcase className="w-6 h-6 text-orange-500" />,
  },
  { name: "Arts", icon: <Palette className="w-6 h-6 text-pink-500" /> },
];

export default function CoursesPage() {
  const [activeCategory, setActiveCategory] = useState("Computer Science");
  const [showModal, setShowModal] = useState(false);
  const [newCourse, setNewCourse] = useState({ name: "", desc: "" });

  const [courses, setCourses] = useState({
    "Computer Science": [
      {
        name: "Data Structures",
        desc: "Learn algorithms & problem solving",
        icon: <Database className="w-6 h-6 text-blue-600" />,
      },
      {
        name: "Web Development",
        desc: "Frontend + Backend full-stack dev",
        icon: <BookOpen className="w-6 h-6 text-green-600" />,
      },
    ],
    Management: [
      {
        name: "Business Strategy",
        desc: "Planning, execution & growth",
        icon: <Users className="w-6 h-6 text-orange-600" />,
      },
    ],
    Arts: [
      {
        name: "Fine Arts",
        desc: "Creative drawing & painting",
        icon: <Palette className="w-6 h-6 text-pink-600" />,
      },
    ],
  });

  const handleAddCourse = () => {
    if (!newCourse.name.trim()) return;
    setCourses((prev) => ({
      ...prev,
      [activeCategory]: [
        ...prev[activeCategory],
        { ...newCourse, icon: <BookOpen className="w-6 h-6 text-gray-600" /> },
      ],
    }));
    setNewCourse({ name: "", desc: "" });
    setShowModal(false);
  };

  const handleDeleteCourse = (index) => {
    setCourses((prev) => ({
      ...prev,
      [activeCategory]: prev[activeCategory].filter((_, i) => i !== index),
    }));
  };

  const handleEditCourse = (index) => {
    const courseToEdit = courses[activeCategory][index];
    setNewCourse({ name: courseToEdit.name, desc: courseToEdit.desc });
    handleDeleteCourse(index);
    setShowModal(true);
  };

  const activeCourses = courses[activeCategory] || [];

  return (
    <div className="p-6 space-y-6 relative">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          📚 Courses Management
        </h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
        >
          <Plus className="w-5 h-5" /> Add Course
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex space-x-4 border-b pb-2">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(cat.name)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              activeCategory === cat.name
                ? "bg-blue-100 text-blue-600 font-semibold"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            {cat.icon}
            {cat.name}
          </button>
        ))}
      </div>

      {/* Courses List */}
      <div className="grid md:grid-cols-3 gap-6">
        {activeCourses.map((course, index) => (
          <div
            key={index}
            className="bg-white border rounded-xl shadow hover:shadow-lg p-5 transition flex flex-col"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-3 rounded-full bg-gray-100">{course.icon}</div>
              <h2 className="text-lg font-semibold text-gray-800">
                {course.name}
              </h2>
            </div>
            <p className="text-gray-500 text-sm flex-grow">{course.desc}</p>

            {/* Actions */}
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => handleEditCourse(index)}
                className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600"
              >
                <Pencil className="w-4 h-4" /> Edit
              </button>
              <button
                onClick={() => handleDeleteCourse(index)}
                className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md relative">
            <h2 className="text-xl font-semibold mb-4">Add / Edit Course</h2>

            <input
              type="text"
              placeholder="Course Name"
              value={newCourse.name}
              onChange={(e) =>
                setNewCourse({ ...newCourse, name: e.target.value })
              }
              className="border rounded-lg px-3 py-2 w-full mb-3"
            />
            <textarea
              placeholder="Description"
              value={newCourse.desc}
              onChange={(e) =>
                setNewCourse({ ...newCourse, desc: e.target.value })
              }
              className="border rounded-lg px-3 py-2 w-full mb-3"
            />

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCourse}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
