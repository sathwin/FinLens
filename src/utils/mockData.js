// Mock data for the application

export const userData = {
  name: "Alex Chen",
  email: "alex.chen@university.edu",
  studentId: "STU2024001",
  netWorth: 12500,
  totalLoanBalance: 45000,
  loanCleared: 12000,
  monthlyPayment: 450,
  nextDueDate: "2025-11-01",
  financialScore: 72,
  incomeMonthly: 2500,
};

export const debtPayoffData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
  datasets: [
    {
      label: 'Remaining Debt',
      data: [45000, 43500, 42000, 40800, 39200, 37800, 36400, 35000, 33600, 33000],
      borderColor: 'rgb(139, 92, 246)',
      backgroundColor: 'rgba(139, 92, 246, 0.1)',
      tension: 0.4,
      fill: true,
    },
  ],
};

export const budgetAllocation = {
  needs: {
    allocated: 1250,
    spent: 980,
    percentage: 50,
    color: '#06b6d4',
  },
  wants: {
    allocated: 750,
    spent: 620,
    percentage: 30,
    color: '#8b5cf6',
  },
  savings: {
    allocated: 500,
    spent: 450,
    percentage: 20,
    color: '#10b981',
  },
};

export const transactions = [
  { id: 1, description: 'Grocery Shopping', amount: -85.50, category: 'Needs', date: '2025-10-20', icon: '🛒' },
  { id: 2, description: 'Part-time Salary', amount: 1200, category: 'Income', date: '2025-10-18', icon: '💰' },
  { id: 3, description: 'Netflix Subscription', amount: -15.99, category: 'Wants', date: '2025-10-17', icon: '🎬' },
  { id: 4, description: 'Textbooks', amount: -240, category: 'Needs', date: '2025-10-15', icon: '📚' },
  { id: 5, description: 'Emergency Fund', amount: -200, category: 'Savings', date: '2025-10-15', icon: '🏦' },
  { id: 6, description: 'Coffee Shop', amount: -12.50, category: 'Wants', date: '2025-10-14', icon: '☕' },
  { id: 7, description: 'Scholarship Grant', amount: 500, category: 'Income', date: '2025-10-12', icon: '🎓' },
  { id: 8, description: 'Utilities', amount: -95, category: 'Needs', date: '2025-10-10', icon: '⚡' },
  { id: 9, description: 'Restaurant', amount: -45, category: 'Wants', date: '2025-10-08', icon: '🍕' },
  { id: 10, description: 'Investment Account', amount: -150, category: 'Savings', date: '2025-10-05', icon: '📈' },
];

export const opportunities = [
  {
    id: 1,
    type: 'Scholarship',
    title: 'STEM Excellence Scholarship',
    organization: 'National Science Foundation',
    amount: 5000,
    deadline: '2025-11-30',
    eligibility: 'GPA > 3.5, STEM major',
    matchScore: 95,
    icon: '🎓',
    description: 'Merit-based scholarship for outstanding STEM students',
  },
  {
    id: 2,
    type: 'Grant',
    title: 'First-Gen Student Grant',
    organization: 'University Financial Aid',
    amount: 3000,
    deadline: '2025-11-15',
    eligibility: 'First-generation college student',
    matchScore: 88,
    icon: '🏆',
    description: 'Need-based grant for first-generation students',
  },
  {
    id: 3,
    type: 'Job',
    title: 'Research Assistant',
    organization: 'Computer Science Dept',
    amount: 2000,
    deadline: '2025-10-25',
    eligibility: 'CS major, 15hrs/week',
    matchScore: 92,
    icon: '💼',
    description: 'Part-time research position in AI/ML lab',
  },
  {
    id: 4,
    type: 'Mentorship',
    title: 'Tech Career Mentorship',
    organization: 'Alumni Network',
    amount: 0,
    deadline: '2025-11-05',
    eligibility: 'Junior/Senior CS students',
    matchScore: 85,
    icon: '🤝',
    description: '1-on-1 mentorship with industry professionals',
  },
  {
    id: 5,
    type: 'Scholarship',
    title: 'Women in Tech Scholarship',
    organization: 'TechWomen Foundation',
    amount: 4000,
    deadline: '2025-12-01',
    eligibility: 'Female tech students',
    matchScore: 78,
    icon: '👩‍💻',
    description: 'Supporting women pursuing careers in technology',
  },
  {
    id: 6,
    type: 'Job',
    title: 'Campus IT Support',
    organization: 'IT Services',
    amount: 1800,
    deadline: '2025-10-28',
    eligibility: 'Tech-savvy, 10-20hrs/week',
    matchScore: 80,
    icon: '💻',
    description: 'Technical support for campus technology',
  },
  {
    id: 7,
    type: 'Grant',
    title: 'Emergency Relief Fund',
    organization: 'Student Services',
    amount: 1500,
    deadline: '2025-11-20',
    eligibility: 'Financial hardship',
    matchScore: 65,
    icon: '🆘',
    description: 'One-time emergency financial assistance',
  },
  {
    id: 8,
    type: 'Job',
    title: 'Freelance Web Developer',
    organization: 'Upwork/Fiverr',
    amount: 2500,
    deadline: 'Ongoing',
    eligibility: 'Portfolio required',
    matchScore: 88,
    icon: '🌐',
    description: 'Remote freelance opportunities',
  },
];

export const loanTimeline = [
  { year: 2021, event: 'Loan Originated', amount: 45000, status: 'completed' },
  { year: 2022, event: 'First Year Payment', amount: 39000, status: 'completed' },
  { year: 2023, event: '25% Milestone', amount: 33750, status: 'completed' },
  { year: 2024, event: 'Current Position', amount: 33000, status: 'current' },
  { year: 2025, event: '50% Milestone', amount: 22500, status: 'upcoming' },
  { year: 2027, event: 'Final Payment', amount: 0, status: 'upcoming' },
];

export const financialGoals = [
  { id: 1, title: 'Emergency Fund', target: 5000, current: 2500, deadline: '2026-06-01' },
  { id: 2, title: 'Pay Off Credit Card', target: 2000, current: 1200, deadline: '2025-12-31' },
  { id: 3, title: 'Save for Graduation', target: 3000, current: 800, deadline: '2026-05-15' },
];
