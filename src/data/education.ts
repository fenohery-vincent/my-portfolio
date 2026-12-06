export interface EducationItem {
  title: string
  school: string
  place: string
  period?: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

export const education: EducationItem[] = [
   {
    title: 'Computer Science AI and Machine Learning',
    school: 'Sharda University',
    place: 'India',
    period: '2026',
  },

  {
    title: 'Civil Engineering & Information Technology',
    school: 'Conservatoire National des Arts et Métiers',
    place: 'Madagascar',
    period: '2025',
  },

  {
    title: 'Graphic Design Certificate',
    school: 'Orange Digital Center',
    place: 'Madagascar',
    period: '2025',
  },

  {
    title: 'High School Graduation',
    school: 'Ecole Sacré-Cœur Antanimena',
    place: 'Madagascar',
    period: '2019',
  },

]

export const skillGroups: SkillGroup[] = [
  { label: 'Learning (Programming)', items: ['HTML, CSS & JavaScript', 'python', 'Java', 'React'] },
  { label: 'Tools', items: ['VS Code', 'Git', 'GitHub', 'Stack Overflow', 'AI coding assistants'] },
  { label: 'Creative', items: ['Graphic design', 'Visual communication', 'UI/UX design'] },
  {
    label: 'Strengths',
    items: ['Initiative', 'Adaptability', 'Communication', 'Creativity', 'Teamwork', 'Problem-solving'],
  },
]
