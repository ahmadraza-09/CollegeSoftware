import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const mockUsers = [
  {
    id: "1",
    name: "John Admin",
    email: "admin@school.edu",
    role: "admin",
    employeeId: "EMP001",
    phone: "+1234567890",
    department: "Administration",
    joiningDate: "2020-01-15",
    status: "active",
  },
  {
    id: "2",
    name: "Dr. Sarah Wilson",
    email: "faculty@school.edu",
    role: "faculty",
    employeeId: "EMP002",
    phone: "+1234567891",
    department: "Computer Science",
    joiningDate: "2019-08-20",
    status: "active",
  },
  {
    id: "3",
    name: "Alice Johnson",
    email: "student@school.edu",
    role: "student",
    studentId: "STU001",
    phone: "+1234567892",
    department: "Computer Science",
    batchId: "batch1",
    joiningDate: "2023-09-01",
    status: "active",
  },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);

    // Mock authentication - in real app, this would be an API call
    const foundUser = mockUsers.find((u) => u.email === email);

    if (foundUser && password === "password") {
      setUser(foundUser);
      localStorage.setItem("currentUser", JSON.stringify(foundUser));
      setLoading(false);
      return true;
    }

    setLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
