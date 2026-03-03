import type { RoundMapping, CompanySize, ExtractedSkills } from '../types/analysis';

export function generateRoundMapping(
  companySize: CompanySize,
  skills: ExtractedSkills
): RoundMapping[] {
  const hasDSA = skills.coreCS.some(s => 
    s.toLowerCase().includes('dsa') || 
    s.toLowerCase().includes('algorithm') ||
    s.toLowerCase().includes('data structure')
  );
  const hasWeb = skills.web.length > 0;
  const hasSystemDesign = skills.coreCS.some(s => 
    s.toLowerCase().includes('system design')
  );
  const hasCoreCS = skills.coreCS.length > 0;

  // Enterprise round mapping
  if (companySize === 'enterprise') {
    return [
      {
        round: 1,
        roundTitle: 'Online Assessment',
        description: 'Aptitude + DSA fundamentals',
        whyItMatters: 'Enterprise companies use standardized tests to filter candidates efficiently. Strong performance here demonstrates your foundational knowledge and problem-solving speed.',
        focusAreas: [
          'Quantitative aptitude (speed, accuracy)',
          'Basic DSA: arrays, strings, sorting',
          'Logical reasoning puzzles',
          'Time management (typically 60-90 mins)'
        ]
      },
      {
        round: 2,
        roundTitle: 'Technical Interview I',
        description: 'DSA + Core CS deep dive',
        whyItMatters: 'This round validates your depth of understanding in computer science fundamentals. Interviewers assess your ability to explain concepts clearly and solve problems methodically.',
        focusAreas: [
          hasDSA ? 'Advanced DSA: trees, graphs, DP' : 'Data structures fundamentals',
          hasCoreCS ? 'OOP principles with examples' : 'Basic programming concepts',
          'Time/space complexity analysis',
          'Code optimization techniques'
        ]
      },
      {
        round: 3,
        roundTitle: 'Technical Interview II',
        description: 'Projects + Tech stack',
        whyItMatters: 'Enterprise teams need developers who can contribute to existing codebases. This round evaluates your practical experience and ability to work with real-world systems.',
        focusAreas: [
          'Deep dive into your projects',
          ...(hasWeb ? ['Web framework specifics', 'API design principles'] : []),
          ...(hasSystemDesign ? ['System design basics'] : ['Architecture understanding']),
          'Debugging and troubleshooting scenarios'
        ]
      },
      {
        round: 4,
        roundTitle: 'Managerial / HR',
        description: 'Behavioral + Culture fit',
        whyItMatters: 'Enterprise success depends on collaboration and alignment with company values. This round ensures you can work effectively in large teams and navigate organizational structures.',
        focusAreas: [
          'STAR method for behavioral questions',
          'Company knowledge and why this role',
          'Conflict resolution examples',
          'Long-term career goals alignment'
        ]
      }
    ];
  }

  // Mid-size round mapping
  if (companySize === 'mid') {
    return [
      {
        round: 1,
        roundTitle: 'Technical Screening',
        description: 'Coding + Problem solving',
        whyItMatters: 'Mid-size companies need versatile developers who can code efficiently while understanding business context. This round balances theory with practical application.',
        focusAreas: [
          'Live coding exercise',
          hasDSA ? 'DSA problem solving' : 'Programming logic',
          'Code quality and readability',
          'Basic system understanding'
        ]
      },
      {
        round: 2,
        roundTitle: 'Technical Deep Dive',
        description: 'Stack expertise + Design',
        whyItMatters: 'Mid-size teams often have specialized roles. This round assesses your expertise in relevant technologies and your ability to design scalable solutions.',
        focusAreas: [
          ...(hasWeb ? ['Frontend/backend architecture', 'Framework-specific questions'] : []),
          ...(hasSystemDesign ? ['High-level design discussion'] : ['Component design']),
          'Database design and optimization',
          'Testing and deployment practices'
        ]
      },
      {
        round: 3,
        roundTitle: 'Culture & Team Fit',
        description: 'Behavioral + Practical scenarios',
        whyItMatters: 'In mid-size companies, every team member has significant impact. This round evaluates your collaboration skills and how you handle real work scenarios.',
        focusAreas: [
          'Team collaboration examples',
          'Handling tight deadlines',
          'Learning agility and adaptability',
          'Questions about team structure and projects'
        ]
      }
    ];
  }

  // Startup round mapping (default)
  return [
    {
      round: 1,
      roundTitle: 'Practical Coding',
      description: 'Real-world problem solving',
      whyItMatters: 'Startups need developers who can ship code quickly. This round tests your ability to solve practical problems with clean, working solutions under time constraints.',
      focusAreas: [
        'Build a small feature end-to-end',
        ...(hasWeb ? ['Full-stack implementation'] : ['Core language proficiency']),
        'Code that works > perfect code',
        'Quick iteration and feedback incorporation'
      ]
    },
    {
      round: 2,
      roundTitle: 'System & Architecture',
      description: 'Design discussion + Stack depth',
      whyItMatters: 'Startups often pivot and scale rapidly. This round assesses your ability to make architectural decisions and your depth of knowledge in your primary technology stack.',
      focusAreas: [
        ...(hasSystemDesign ? ['Scalable architecture design'] : ['Component architecture']),
        ...(hasWeb ? ['API design', 'Database schema design'] : ['Core system design']),
        'Trade-off analysis (speed vs quality)',
        'Technology choice justification'
      ]
    },
    {
      round: 3,
      roundTitle: 'Culture Fit & Impact',
      description: 'Startup mindset + Ownership',
      whyItMatters: 'Startup success requires ownership mentality and adaptability. This round evaluates your willingness to wear multiple hats and drive impact in ambiguous situations.',
      focusAreas: [
        'Previous startup experience (if any)',
        'Handling ambiguity and changing priorities',
        'Initiative and ownership examples',
        'Why this startup / mission alignment'
      ]
    }
  ];
}
