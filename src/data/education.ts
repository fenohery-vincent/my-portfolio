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
    title: 'High School Graduation',
    school: 'High school',
    place: 'Madagascar',
    period: '2019',
  },
  {
    title: 'Information Technology',
    school: 'CNAM',
    place: 'Madagascar',
  },
  {
    title: 'University studies',
    school: 'Sharda University',
    place: 'India',
  },
  {
    title: 'Graphic Design Certificate',
    school: 'Add the issuing organization',
    place: 'Add the place',
  },
]

export const skillGroups: SkillGroup[] = [
  { label: 'Learning (Programming)', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { label: 'Tools', items: ['VS Code', 'Git', 'GitHub', 'Figma', 'AI coding assistants'] },
  { label: 'Creative', items: ['Graphic design', 'Visual communication', 'UI/UX design'] },
  {
    label: 'Strengths',
    items: ['Initiative', 'Adaptability', 'Communication', 'Creativity', 'Teamwork', 'Problem-solving'],
  },
]
