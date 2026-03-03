import type { ExtractedSkills, ChecklistItem, PlanItem } from '../types/analysis';
import { getDetectedCategories } from './skillExtractor';

export function generateChecklist(skills: ExtractedSkills): ChecklistItem[] {
  const hasWeb = skills.web.length > 0;
  const hasData = skills.data.length > 0;
  const hasCloud = skills.cloudDevOps.length > 0;
  const hasTesting = skills.testing.length > 0;
  const hasCoreCS = skills.coreCS.length > 0;

  const round1: ChecklistItem = {
    round: 1,
    roundTitle: 'Aptitude / Basics',
    items: [
      'Practice quantitative aptitude problems (speed, distance, time, percentages)',
      'Solve logical reasoning puzzles (patterns, series, coding-decoding)',
      'Review verbal ability (grammar, comprehension, vocabulary)',
      'Complete 2 full-length aptitude mock tests',
      'Brush up on basic mathematics (probability, permutations, combinations)',
    ],
  };

  const round2Items: string[] = [
    'Review fundamental data structures (arrays, linked lists, stacks, queues)',
    'Practice tree and graph traversal algorithms (BFS, DFS)',
    'Solve 5 problems each on sorting and searching algorithms',
    'Study dynamic programming approaches (memoization, tabulation)',
  ];

  if (hasCoreCS) {
    round2Items.push('Revise OOP concepts (inheritance, polymorphism, encapsulation)');
    round2Items.push('Study OS concepts (processes, threads, memory management)');
    round2Items.push('Review DBMS basics (normalization, indexing, transactions)');
  }

  const round2: ChecklistItem = {
    round: 2,
    roundTitle: 'DSA + Core CS',
    items: round2Items.slice(0, 8),
  };

  const round3Items: string[] = [
    'Prepare project explanations (architecture, challenges, impact)',
    'Review your strongest programming language in depth',
    'Practice explaining your code clearly and concisely',
  ];

  if (hasWeb) {
    round3Items.push(`Study ${skills.web.slice(0, 2).join(', ')} concepts and best practices`);
    round3Items.push('Understand REST API design principles and HTTP methods');
    round3Items.push('Review frontend-backend integration patterns');
  }

  if (hasData) {
    round3Items.push(`Practice ${skills.data.slice(0, 2).join(', ')} query optimization`);
    round3Items.push('Study database design and normalization');
  }

  if (hasCloud) {
    round3Items.push(`Learn ${skills.cloudDevOps.slice(0, 2).join(', ')} fundamentals`);
    round3Items.push('Understand containerization and deployment strategies');
  }

  if (hasTesting) {
    round3Items.push(`Review ${skills.testing.slice(0, 2).join(', ')} testing approaches`);
  }

  const round3: ChecklistItem = {
    round: 3,
    roundTitle: 'Tech Interview (Projects + Stack)',
    items: round3Items.slice(0, 8),
  };

  const round4: ChecklistItem = {
    round: 4,
    roundTitle: 'Managerial / HR',
    items: [
      'Prepare STAR format answers for behavioral questions',
      'Research company background, products, and culture',
      'Practice "Tell me about yourself" pitch (2 minutes)',
      'Prepare questions to ask the interviewer',
      'Review your resume thoroughly - every point should be explainable',
      'Practice salary negotiation strategies',
      'Prepare answers for "Why this company?" and "Why this role?"',
      'Do mock HR interviews with a friend or mentor',
    ],
  };

  return [round1, round2, round3, round4];
}

export function generate7DayPlan(skills: ExtractedSkills): PlanItem[] {
  const hasWeb = skills.web.length > 0;
  const hasData = skills.data.length > 0;
  const hasCloud = skills.cloudDevOps.length > 0;
  const hasLanguages = skills.languages.length > 0;
  const hasCoreCS = skills.coreCS.length > 0;

  const plan: PlanItem[] = [
    {
      day: 1,
      focus: 'Basics + Core CS Fundamentals',
      tasks: [
        'Review aptitude formulas and shortcuts (2 hours)',
        hasCoreCS ? 'Study OOP principles with examples (2 hours)' : 'Learn basic OOP concepts (2 hours)',
        'Practice 10 aptitude problems (1 hour)',
        'Read about company culture and values (30 mins)',
      ],
    },
    {
      day: 2,
      focus: 'Data Structures & Algorithms',
      tasks: [
        'Revise arrays, linked lists, stacks, queues (2 hours)',
        'Solve 5 LeetCode easy problems (2 hours)',
        hasCoreCS ? 'Study OS concepts - processes, threads (1 hour)' : 'Learn basic OS concepts (1 hour)',
        'Review time and space complexity analysis (1 hour)',
      ],
    },
    {
      day: 3,
      focus: 'Advanced DSA + Coding Practice',
      tasks: [
        'Practice tree and graph problems (2 hours)',
        'Solve 3 LeetCode medium problems (2 hours)',
        'Study dynamic programming patterns (2 hours)',
        hasLanguages ? `Review ${skills.languages[0]} advanced features (1 hour)` : 'Review programming language basics (1 hour)',
      ],
    },
    {
      day: 4,
      focus: 'More Coding + System Understanding',
      tasks: [
        'Solve 5 mixed difficulty problems (3 hours)',
        hasData ? `Practice ${skills.data[0]} queries and optimization (2 hours)` : 'Learn basic SQL queries (2 hours)',
        'Review sorting and searching algorithms (1 hour)',
      ],
    },
    {
      day: 5,
      focus: 'Projects + Resume Alignment',
      tasks: [
        'Document your top 2 projects - architecture, challenges, impact (2 hours)',
        'Align resume with JD keywords (1 hour)',
        hasWeb ? `Build a small ${skills.web[0]} component (2 hours)` : 'Review web development basics (2 hours)',
        'Prepare project presentation talking points (1 hour)',
      ],
    },
    {
      day: 6,
      focus: 'Mock Interview Questions',
      tasks: [
        'Practice 10 technical questions out loud (2 hours)',
        hasCloud ? `Study ${skills.cloudDevOps[0]} interview questions (1 hour)` : 'Learn cloud basics (1 hour)',
        'Do a mock coding interview with timer (1 hour)',
        'Prepare behavioral question answers using STAR (2 hours)',
      ],
    },
    {
      day: 7,
      focus: 'Revision + Weak Areas',
      tasks: [
        'Review all mistakes from past 6 days (2 hours)',
        'Focus on weakest topics identified (2 hours)',
        'Light revision of key concepts (1 hour)',
        'Relax and get good sleep before interview (rest of day)',
      ],
    },
  ];

  return plan;
}

export function generateQuestions(skills: ExtractedSkills): string[] {
  const questions: string[] = [];

  // Core CS questions
  if (skills.coreCS.some(s => s.toLowerCase().includes('dsa') || s.toLowerCase().includes('algorithm'))) {
    questions.push('How would you optimize search in sorted data? Explain binary search.');
    questions.push('What is the time complexity of quicksort and when does it degrade?');
    questions.push('Explain the difference between BFS and DFS. When would you use each?');
  }

  if (skills.coreCS.some(s => s.toLowerCase().includes('oop'))) {
    questions.push('Explain the four pillars of OOP with real-world examples.');
    questions.push('What is polymorphism? Explain compile-time vs runtime polymorphism.');
  }

  if (skills.coreCS.some(s => s.toLowerCase().includes('dbms'))) {
    questions.push('Explain database normalization. What are the different normal forms?');
    questions.push('What is the difference between clustered and non-clustered indexes?');
  }

  // Language-specific questions
  if (skills.languages.some(s => s.toLowerCase().includes('java'))) {
    questions.push('Explain the difference between String, StringBuilder, and StringBuffer in Java.');
    questions.push('What is the Java Collections Framework? Explain List, Set, and Map.');
  }

  if (skills.languages.some(s => s.toLowerCase().includes('python'))) {
    questions.push('What are Python decorators and how do they work?');
    questions.push('Explain list comprehensions and generator expressions in Python.');
  }

  if (skills.languages.some(s => s.toLowerCase().includes('javascript') || s.toLowerCase().includes('typescript'))) {
    questions.push('Explain closures in JavaScript with an example.');
    questions.push('What is the event loop in JavaScript? How does async/await work?');
  }

  // Web questions
  if (skills.web.some(s => s.toLowerCase().includes('react'))) {
    questions.push('Explain React state management options. When would you use Context vs Redux?');
    questions.push('What are React Hooks? Explain useEffect and its dependency array.');
    questions.push('How does React virtual DOM work? Why is it efficient?');
  }

  if (skills.web.some(s => s.toLowerCase().includes('node'))) {
    questions.push('How does Node.js handle asynchronous operations?');
    questions.push('Explain the middleware pattern in Express.js.');
  }

  // Data questions
  if (skills.data.some(s => s.toLowerCase().includes('sql'))) {
    questions.push('Explain indexing and when it helps. What are the trade-offs?');
    questions.push('Write a SQL query to find the second highest salary.');
    questions.push('What is the difference between INNER JOIN and LEFT JOIN?');
  }

  if (skills.data.some(s => s.toLowerCase().includes('mongo'))) {
    questions.push('When would you choose MongoDB over a relational database?');
    questions.push('Explain MongoDB aggregation pipeline with an example.');
  }

  // Cloud/DevOps questions
  if (skills.cloudDevOps.some(s => s.toLowerCase().includes('aws'))) {
    questions.push('Explain AWS EC2, S3, and RDS. When would you use each?');
    questions.push('What is auto-scaling in AWS and how does it work?');
  }

  if (skills.cloudDevOps.some(s => s.toLowerCase().includes('docker'))) {
    questions.push('What is containerization? How does Docker differ from VMs?');
    questions.push('Explain Dockerfile, Docker image, and Docker container.');
  }

  if (skills.cloudDevOps.some(s => s.toLowerCase().includes('kubernetes'))) {
    questions.push('What is Kubernetes? Explain pods, services, and deployments.');
  }

  // Testing questions
  if (skills.testing.length > 0) {
    questions.push('What is the difference between unit testing and integration testing?');
    questions.push('Explain TDD (Test Driven Development) and its benefits.');
  }

  // General questions if not enough specific ones
  const generalQuestions = [
    'Tell me about yourself and your technical background.',
    'What is your strongest programming language and why?',
    'Describe a challenging bug you faced and how you solved it.',
    'How do you keep your technical skills up to date?',
    'Explain the MVC architecture pattern.',
    'What is the difference between REST and SOAP?',
    'How would you design a URL shortener service?',
    'What are your career goals for the next 3 years?',
  ];

  // Fill up to 10 questions
  while (questions.length < 10 && generalQuestions.length > 0) {
    const q = generalQuestions.shift();
    if (q && !questions.includes(q)) {
      questions.push(q);
    }
  }

  return questions.slice(0, 10);
}

export function calculateReadinessScore(
  skills: ExtractedSkills,
  company: string,
  role: string,
  jdText: string
): number {
  let score = 35;

  // +5 per detected category (max 30)
  const detectedCategories = getDetectedCategories(skills);
  score += Math.min(detectedCategories.length * 5, 30);

  // +10 if company name provided
  if (company && company.trim().length > 0) {
    score += 10;
  }

  // +10 if role provided
  if (role && role.trim().length > 0) {
    score += 10;
  }

  // +10 if JD length > 800 chars
  if (jdText && jdText.length > 800) {
    score += 10;
  }

  // Cap at 100
  return Math.min(score, 100);
}
