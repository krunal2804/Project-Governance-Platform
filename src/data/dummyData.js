// src/data/dummyData.js

// Remove the services export completely

export const users = [
  {
    id: 1,
    name: "Rajesh Kumar",
    email: "rajesh@company.com",
    role: "system_owner",
    phone: "+91 98765 43210",
    password: "admin123"
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@company.com",
    role: "manager",
    phone: "+91 98765 43211",
    password: "manager123"
  },
  {
    id: 3,
    name: "Amit Patel",
    email: "amit@company.com",
    role: "consultant",
    phone: "+91 98765 43212",
    password: "consultant123",
    specialization: "Senior Consultant",
    experience: "8 years"
  },
  {
    id: 4,
    name: "Suresh Mehta",
    email: "suresh@tata.com",
    role: "client",
    company: "TATA",
    phone: "+91 98765 43213",
    password: "client123"
  },
  {
    id: 5,
    name: "Neha Desai",
    email: "neha@company.com",
    role: "consultant",
    phone: "+91 98765 43214",
    password: "consultant123",
    specialization: "Consultant",
    experience: "5 years"
  },
  {
    id: 6,
    name: "Vikram Singh",
    email: "vikram@company.com",
    role: "consultant",
    phone: "+91 98765 43215",
    password: "consultant123",
    specialization: "Junior Consultant",
    experience: "3 years"
  },
  {
    id: 7,
    name: "Anjali Reddy",
    email: "anjali@company.com",
    role: "consultant",
    phone: "+91 98765 43216",
    password: "consultant123",
    specialization: "Senior Consultant",
    experience: "10 years"
  },
  {
    id: 8,
    name: "Karan Malhotra",
    email: "karan@company.com",
    role: "consultant",
    phone: "+91 98765 43217",
    password: "consultant123",
    specialization: "Consultant",
    experience: "4 years"
  }
];

export const companies = [
  {
    id: 1,
    name: "TATA",
    contactPerson: "Ratan Tata",
    email: "ratan@tata.com",
    phone: "+91 22 6665 7890",
    address: "Mumbai, Maharashtra",
    createdDate: "2024-01-15",
    status: "active",
    assignmentsCount: 4
  },
  {
    id: 2,
    name: "Reliance Industries",
    contactPerson: "Mukesh Ambani",
    email: "mukesh@reliance.com",
    phone: "+91 22 3555 5000",
    address: "Mumbai, Maharashtra",
    createdDate: "2024-02-10",
    status: "active",
    assignmentsCount: 2
  },
  {
    id: 3,
    name: "Adani Group",
    contactPerson: "Gautam Adani",
    email: "gautam@adani.com",
    phone: "+91 79 2656 5555",
    address: "Ahmedabad, Gujarat",
    createdDate: "2024-03-05",
    status: "active",
    assignmentsCount: 3
  }
];

export const assignments = [
  {
    id: 1,
    name: "TATA - Gujarat",
    companyId: 1,
    companyName: "TATA",
    location: "Gujarat, Ahmedabad",
    startDate: "2024-02-01",
    endDate: "2024-08-01",
    status: "in_progress",
    projectsCount: 3,
    principalConsultantId: 3,
    principalConsultantName: "Amit Patel",
    teamConsultants: [3, 5, 6], // IDs of consultants
    teamConsultantNames: ["Amit Patel", "Neha Desai", "Vikram Singh"]
  },
  {
    id: 2,
    name: "TATA - Pune",
    companyId: 1,
    companyName: "TATA",
    location: "Pune, Maharashtra",
    startDate: "2024-03-15",
    endDate: "2024-09-15",
    status: "in_progress",
    projectsCount: 2,
    principalConsultantId: 7,
    principalConsultantName: "Anjali Reddy",
    teamConsultants: [7, 8],
    teamConsultantNames: ["Anjali Reddy", "Karan Malhotra"]
  },
  {
    id: 3,
    name: "TATA - Punjab",
    companyId: 1,
    companyName: "TATA",
    location: "Punjab, Ludhiana",
    startDate: "2024-04-01",
    endDate: "2024-10-01",
    status: "planning",
    projectsCount: 1,
    principalConsultantId: 3,
    principalConsultantName: "Amit Patel",
    teamConsultants: [3, 5],
    teamConsultantNames: ["Amit Patel", "Neha Desai"]
  },
  {
    id: 4,
    name: "TATA - Kerala",
    companyId: 1,
    companyName: "TATA",
    location: "Kerala, Kochi",
    startDate: "2024-05-01",
    endDate: "2024-11-01",
    status: "planning",
    projectsCount: 0,
    principalConsultantId: 7,
    principalConsultantName: "Anjali Reddy",
    teamConsultants: [7, 6, 8],
    teamConsultantNames: ["Anjali Reddy", "Vikram Singh", "Karan Malhotra"]
  },
  {
    id: 5,
    name: "Reliance - Mumbai",
    companyId: 2,
    companyName: "Reliance Industries",
    location: "Mumbai, Maharashtra",
    startDate: "2024-04-01",
    endDate: "2024-10-01",
    status: "in_progress",
    projectsCount: 2,
    principalConsultantId: 3,
    principalConsultantName: "Amit Patel",
    teamConsultants: [3, 5, 8],
    teamConsultantNames: ["Amit Patel", "Neha Desai", "Karan Malhotra"]
  },
  {
    id: 6,
    name: "Reliance - Gujarat",
    companyId: 2,
    companyName: "Reliance Industries",
    location: "Gujarat, Jamnagar",
    startDate: "2024-06-01",
    endDate: "2024-12-01",
    status: "planning",
    projectsCount: 0,
    principalConsultantId: 7,
    principalConsultantName: "Anjali Reddy",
    teamConsultants: [7, 6],
    teamConsultantNames: ["Anjali Reddy", "Vikram Singh"]
  },
  {
    id: 7,
    name: "Adani - Ahmedabad Unit 1",
    companyId: 3,
    companyName: "Adani Group",
    location: "Ahmedabad, Gujarat",
    startDate: "2024-01-20",
    endDate: "2024-07-20",
    status: "completed",
    projectsCount: 1,
    principalConsultantId: 3,
    principalConsultantName: "Amit Patel",
    teamConsultants: [3, 5],
    teamConsultantNames: ["Amit Patel", "Neha Desai"]
  }
];

export const projects = [
  {
    id: 1,
    name: "Inventory Management System",
    assignmentId: 1,
    assignmentName: "TATA - Gujarat",
    companyName: "TATA",
    description: "Implement comprehensive inventory tracking and management system",
    startDate: "2024-02-01",
    endDate: "2024-05-01",
    status: "in_progress",
    progress: 65,
    consultants: [3, 5],
    consultantNames: ["Amit Patel", "Neha Desai"],
    budget: 500000,
    spent: 325000
  },
  {
    id: 2,
    name: "Time and Motion Study",
    assignmentId: 1,
    assignmentName: "TATA - Gujarat",
    companyName: "TATA",
    description: "Analyze workflow and optimize production timing",
    startDate: "2024-03-01",
    endDate: "2024-08-01",
    status: "in_progress",
    progress: 40,
    consultants: [6],
    consultantNames: ["Vikram Singh"],
    budget: 300000,
    spent: 120000
  },
  {
    id: 3,
    name: "Cost Control Implementation",
    assignmentId: 1,
    assignmentName: "TATA - Gujarat",
    companyName: "TATA",
    description: "Develop and implement cost reduction strategies",
    startDate: "2024-04-01",
    endDate: "2024-07-01",
    status: "planning",
    progress: 15,
    consultants: [3, 5, 6],
    consultantNames: ["Amit Patel", "Neha Desai", "Vikram Singh"],
    budget: 400000,
    spent: 60000
  },
  {
    id: 4,
    name: "Process Documentation",
    assignmentId: 2,
    assignmentName: "TATA - Pune",
    companyName: "TATA",
    description: "Document all operational processes and procedures",
    startDate: "2024-03-15",
    endDate: "2024-06-15",
    status: "in_progress",
    progress: 55,
    consultants: [7, 8],
    consultantNames: ["Anjali Reddy", "Karan Malhotra"],
    budget: 200000,
    spent: 110000
  },
  {
    id: 5,
    name: "Quality Management System",
    assignmentId: 2,
    assignmentName: "TATA - Pune",
    companyName: "TATA",
    description: "Establish ISO compliant quality management framework",
    startDate: "2024-04-01",
    endDate: "2024-09-01",
    status: "in_progress",
    progress: 35,
    consultants: [7],
    consultantNames: ["Anjali Reddy"],
    budget: 350000,
    spent: 122500
  }
];

export const announcements = [
  {
    id: 1,
    title: "New Project Assignment - TATA Gujarat",
    message: "You have been assigned to the Inventory Management System project. Please review the project details and timeline.",
    from: "Priya Sharma",
    fromId: 2,
    to: [3, 5],
    toNames: ["Amit Patel", "Neha Desai"],
    date: "2024-01-28",
    priority: "high",
    read: false,
    projectId: 1
  },
  {
    id: 2,
    title: "Project Deadline Reminder",
    message: "Reminder: Time and Motion Study project deliverable due in 2 weeks.",
    from: "Priya Sharma",
    fromId: 2,
    to: [6],
    toNames: ["Vikram Singh"],
    date: "2024-01-25",
    priority: "medium",
    read: true,
    projectId: 2
  },
  {
    id: 3,
    title: "Client Meeting Scheduled",
    message: "Meeting with TATA management scheduled for next Monday at 10 AM. Please prepare progress report.",
    from: "Priya Sharma",
    fromId: 2,
    to: [3, 5, 6],
    toNames: ["Amit Patel", "Neha Desai", "Vikram Singh"],
    date: "2024-01-27",
    priority: "high",
    read: false,
    projectId: 1
  }
];

export const dashboardStats = {
  system_owner: {
    totalCompanies: 3,
    totalAssignments: 7,
    totalProjects: 5,
    activeProjects: 4,
    totalConsultants: 6,
    totalManagers: 1,
    totalClients: 1,
    revenue: 2200000,
    revenueThisMonth: 625000
  },
  manager: {
    assignedAssignments: 7,
    activeProjects: 4,
    totalConsultants: 6,
    pendingApprovals: 3,
    upcomingDeadlines: 2
  },
  consultant: {
    assignedProjects: 3,
    completedTasks: 12,
    pendingTasks: 8,
    upcomingDeadlines: 2
  },
  client: {
    activeProjects: 4,
    completedProjects: 1,
    overallProgress: 52,
    nextMilestone: "Quality Control Phase 2"
  }
};

export const activityLog = [
  {
    id: 1,
    user: "Priya Sharma",
    action: "sent announcement",
    target: "New Project Assignment - TATA Gujarat",
    timestamp: "2024-01-28 10:30 AM"
  },
  {
    id: 2,
    user: "Amit Patel",
    action: "updated progress",
    target: "Inventory Management System - 65%",
    timestamp: "2024-01-28 09:15 AM"
  },
  {
    id: 3,
    user: "Rajesh Kumar",
    action: "created assignment",
    target: "TATA - Kerala",
    timestamp: "2024-01-27 03:45 PM"
  },
  {
    id: 4,
    user: "Neha Desai",
    action: "completed task",
    target: "Process Documentation - Phase 1",
    timestamp: "2024-01-27 02:20 PM"
  },
  {
    id: 5,
    user: "Priya Sharma",
    action: "created project",
    target: "Quality Management System",
    timestamp: "2024-01-26 11:00 AM"
  }
];