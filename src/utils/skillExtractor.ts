import type { ExtractedSkills, SkillCategory } from '../types/analysis';

const skillKeywords: Record<Exclude<SkillCategory, 'other'>, string[]> = {
  coreCS: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'System Design', 'Algorithms', 'Data Structures'],
  languages: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Go', 'Rust', 'PHP', 'Ruby', 'Swift', 'Kotlin'],
  web: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'HTML', 'CSS', 'Angular', 'Vue', 'Django', 'Flask', 'Spring Boot'],
  data: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch', 'Cassandra', 'DynamoDB', 'Firebase'],
  cloudDevOps: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Jenkins', 'GitHub Actions', 'Terraform', 'Ansible', 'Nginx'],
  testing: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Mocha', 'Cucumber', 'Postman', 'JMeter'],
};

// Default skills when no skills are detected
const defaultSkills = ['Communication', 'Problem solving', 'Basic coding', 'Projects'];

export function extractSkills(jdText: string): ExtractedSkills {
  const text = jdText.toLowerCase();
  const extracted: ExtractedSkills = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloudDevOps: [],
    testing: [],
    other: [],
  };

  (Object.keys(skillKeywords) as Exclude<SkillCategory, 'other'>[]).forEach((category) => {
    skillKeywords[category].forEach((skill) => {
      // Match whole words only
      const regex = new RegExp(`\\b${skill.toLowerCase().replace(/[.+]/g, '\\$&')}\\b`);
      if (regex.test(text)) {
        if (!extracted[category].includes(skill)) {
          extracted[category].push(skill);
        }
      }
    });
  });

  // If no skills detected, populate 'other' with default skills
  if (!hasAnySkills(extracted)) {
    extracted.other = [...defaultSkills];
  }

  return extracted;
}

export function getDetectedCategories(skills: ExtractedSkills): SkillCategory[] {
  return (Object.keys(skills) as SkillCategory[]).filter(
    (category) => skills[category].length > 0
  );
}

export function hasAnySkills(skills: ExtractedSkills): boolean {
  return (Object.keys(skills) as SkillCategory[]).some(
    (category) => skills[category].length > 0
  );
}

export function getSkillCount(skills: ExtractedSkills): number {
  return Object.values(skills).reduce((acc, arr) => acc + arr.length, 0);
}
