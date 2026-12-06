export type ProjectStatus =
  | 'Planning'
  | 'In Development'
  | 'Prototype'
  | 'Completed'
  | 'Archived'

export interface Project {
  id: string
  title: string
  category: string
  description: string
  status: ProjectStatus
}

export const projects: Project[] = [
  {
    id: '01',
    title: 'Global Learning Hub',
    category: 'Interactive English-learning platform',
    description: 'A website to help people practice English with simple interactive lessons.',
    status: 'Planning',
  },
  {
    id: '02',
    title: 'Scholarship Tracker',
    category: 'Application organizer',
    description: 'A tool to organize scholarship and university applications and deadlines.',
    status: 'Planning',
  },
  {
    id: '03',
    title: 'Personal Finance Tracker',
    category: 'Student budgeting app',
    description: 'A simple app to track a student budget, income, and expenses.',
    status: 'Planning',
  },
]
