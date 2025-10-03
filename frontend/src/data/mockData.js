export const mockCourses = [
  {
    id: "course1",
    name: "Bachelor of Computer Science",
    code: "BCS",
    description: "Comprehensive computer science program",
    credits: 120,
    durationMonths: 36,
    department: "Computer Science",
    status: "active",
  },
  {
    id: "course2",
    name: "Master of Business Administration",
    code: "MBA",
    description: "Advanced business management program",
    credits: 60,
    durationMonths: 24,
    department: "Business",
    status: "active",
  },
];

export const mockSubjects = [
  {
    id: "subject1",
    name: "Data Structures & Algorithms",
    code: "CS201",
    courseId: "course1",
    credits: 4,
    semester: 3,
    description: "Fundamental data structures and algorithms",
  },
  {
    id: "subject2",
    name: "Database Management Systems",
    code: "CS301",
    courseId: "course1",
    credits: 3,
    semester: 5,
    description: "Database design and management",
  },
  {
    id: "subject3",
    name: "Strategic Management",
    code: "MBA101",
    courseId: "course2",
    credits: 3,
    semester: 1,
    description: "Business strategy and planning",
  },
];

export const mockBatches = [
  {
    id: "batch1",
    name: "BCS 2023-A",
    courseId: "course1",
    year: 2023,
    semester: 3,
    academicYear: "2023-2024",
    status: "active",
  },
  {
    id: "batch2",
    name: "MBA 2024-A",
    courseId: "course2",
    year: 2024,
    semester: 1,
    academicYear: "2024-2025",
    status: "active",
  },
];

export const mockTimetable = [
  {
    id: "tt1",
    subjectId: "subject1",
    subjectName: "Data Structures & Algorithms",
    facultyId: "2",
    facultyName: "Dr. Sarah Wilson",
    batchId: "batch1",
    dayOfWeek: 1,
    startTime: "09:00",
    endTime: "10:30",
    roomNumber: "CS-101",
  },
  {
    id: "tt2",
    subjectId: "subject2",
    subjectName: "Database Management Systems",
    facultyId: "2",
    facultyName: "Dr. Sarah Wilson",
    batchId: "batch1",
    dayOfWeek: 2,
    startTime: "11:00",
    endTime: "12:30",
    roomNumber: "CS-102",
  },
  {
    id: "tt3",
    subjectId: "subject3",
    subjectName: "Strategic Management",
    facultyId: "2",
    facultyName: "Dr. Sarah Wilson",
    batchId: "batch2",
    dayOfWeek: 3,
    startTime: "14:00",
    endTime: "15:30",
    roomNumber: "BM-201",
  },
];

// Add this somewhere above mockTimetable or near mockAttendance

export const mockStudents = [
  {
    id: "3",
    name: "Alice Johnson",
    rollNumber: "BCS23-001",
    email: "alice.johnson@example.com",
    batchId: "batch1",
    courseId: "course1",
    subjects: ["subject1", "subject2"],
    status: "active",
  },
  {
    id: "4",
    name: "Bob Smith",
    rollNumber: "BCS23-002",
    email: "bob.smith@example.com",
    batchId: "batch1",
    courseId: "course1",
    subjects: ["subject1", "subject2"],
    status: "active",
  },
  {
    id: "5",
    name: "Charlie Davis",
    rollNumber: "MBA24-001",
    email: "charlie.davis@example.com",
    batchId: "batch2",
    courseId: "course2",
    subjects: ["subject3"],
    status: "active",
  },
];


export const mockAttendance = [
  {
    id: "att1",
    studentId: "3",
    studentName: "Alice Johnson",
    subjectId: "subject1",
    subjectName: "Data Structures & Algorithms",
    facultyId: "2",
    batchId: "batch1",
    date: "2024-12-15",
    status: "present",
    method: "manual",
    markedAt: "2024-12-15T09:15:00Z",
  },
  {
    id: "att2",
    studentId: "3",
    studentName: "Alice Johnson",
    subjectId: "subject2",
    subjectName: "Database Management Systems",
    facultyId: "2",
    batchId: "batch1",
    date: "2024-12-14",
    status: "absent",
    method: "manual",
    markedAt: "2024-12-14T11:15:00Z",
    notes: "Medical leave",
  },
];

export const mockExams = [
  {
    id: "exam1",
    subjectId: "subject1",
    subjectName: "Data Structures & Algorithms",
    batchId: "batch1",
    name: "Midterm Examination",
    type: "midterm",
    date: "2024-12-20",
    startTime: "10:00",
    durationMinutes: 180,
    totalMarks: 100,
    roomNumber: "EXAM-HALL-1",
    status: "scheduled",
  },
  {
    id: "exam2",
    subjectId: "subject2",
    subjectName: "Database Management Systems",
    batchId: "batch1",
    name: "Final Examination",
    type: "final",
    date: "2024-12-22",
    startTime: "09:00",
    durationMinutes: 180,
    totalMarks: 100,
    roomNumber: "EXAM-HALL-2",
    status: "scheduled",
  },
];

export const mockResults = [
  {
    id: "result1",
    examId: "exam1",
    examName: "Midterm Examination - Data Structures",
    studentId: "3",
    marksObtained: 85,
    totalMarks: 100,
    grade: "A",
    percentage: 85,
    remarks: "Excellent performance",
  },
];

export const mockFees = [
  {
    id: "fee1",
    studentId: "3",
    feeType: "Tuition Fee",
    amount: 5000,
    dueDate: "2024-12-31",
    paidAmount: 0,
    status: "pending",
    academicYear: "2023-2024",
    semester: 3,
  },
  {
    id: "fee2",
    studentId: "3",
    feeType: "Lab Fee",
    amount: 500,
    dueDate: "2024-11-30",
    paidAmount: 500,
    paymentDate: "2024-11-15",
    status: "paid",
    academicYear: "2023-2024",
    semester: 3,
  },
];

export const mockLibraryBooks = [
  {
    id: "book1",
    isbn: "978-0134685991",
    title: "Effective Java",
    author: "Joshua Bloch",
    publisher: "Addison-Wesley",
    publicationYear: 2018,
    category: "Computer Science",
    totalCopies: 5,
    availableCopies: 3,
    location: "CS-Section-A1",
    status: "available",
  },
  {
    id: "book2",
    isbn: "978-0262033848",
    title: "Introduction to Algorithms",
    author: "Thomas H. Cormen",
    publisher: "MIT Press",
    publicationYear: 2009,
    category: "Computer Science",
    totalCopies: 10,
    availableCopies: 7,
    location: "CS-Section-A2",
    status: "available",
  },
];

export const mockLibraryTransactions = [
  {
    id: "trans1",
    bookId: "book1",
    bookTitle: "Effective Java",
    borrowerId: "3",
    borrowerName: "Alice Johnson",
    issueDate: "2024-12-01",
    dueDate: "2024-12-15",
    status: "issued",
    fineAmount: 0,
  },
];

export const mockAssets = [
  {
    id: "asset1",
    name: "Dell OptiPlex 7090",
    type: "Computer",
    serialNumber: "DL7090001",
    purchaseDate: "2023-01-15",
    purchaseValue: 800,
    location: "CS Lab 1",
    assignedTo: "CS Department",
    status: "assigned",
    condition: "good",
  },
  {
    id: "asset2",
    name: "Epson L3250 Printer",
    type: "Printer",
    serialNumber: "EP3250001",
    purchaseDate: "2023-03-10",
    purchaseValue: 200,
    location: "Admin Office",
    status: "available",
    condition: "excellent",
  },
];

export const mockLeaveRequests = [
  {
    id: "leave1",
    userId: "3",
    userName: "Alice Johnson",
    leaveType: "sick",
    fromDate: "2024-12-18",
    toDate: "2024-12-20",
    totalDays: 3,
    reason: "Medical treatment required",
    status: "pending",
    appliedDate: "2024-12-16",
  },
  {
    id: "leave2",
    userId: "2",
    userName: "Dr. Sarah Wilson",
    leaveType: "annual",
    fromDate: "2024-12-23",
    toDate: "2024-12-30",
    totalDays: 8,
    reason: "Family vacation",
    status: "approved",
    appliedDate: "2024-11-15",
    approvedBy: "John Admin",
    approvedDate: "2024-11-16",
  },
];

export const mockNotifications = [
  {
    id: "notif1",
    userId: "3",
    type: "warning",
    title: "Fee Due Reminder",
    message: "Your tuition fee of $5,000 is due on December 31, 2024",
    isRead: false,
    createdAt: "2024-12-15T10:00:00Z",
    actionUrl: "/fees",
  },
  {
    id: "notif2",
    userId: "3",
    type: "info",
    title: "Exam Schedule Updated",
    message:
      "Midterm exam for Data Structures has been scheduled for December 20, 2024",
    isRead: true,
    createdAt: "2024-12-14T14:30:00Z",
    actionUrl: "/exams",
  },
  {
    id: "notif3",
    userId: "2",
    type: "success",
    title: "Leave Approved",
    message: "Your annual leave request has been approved",
    isRead: false,
    createdAt: "2024-11-16T09:15:00Z",
    actionUrl: "/leave",
  },
];

export const mockReports = [
  {
    id: "report1",
    type: "attendance",
    title: "Monthly Attendance Report - December 2024",
    generatedBy: "John Admin",
    generatedDate: "2024-12-15",
    parameters: {
      month: "December",
      year: 2024,
      batch: "BCS 2023-A",
    },
    data: {
      totalClasses: 20,
      averageAttendance: 85.5,
      studentsWithLowAttendance: 2,
    },
  },
];

