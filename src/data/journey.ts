export interface JourneyStep {
  title: string
  place: string
  description: string
  period?: string
}

export const journey: JourneyStep[] = [
  {
    title: 'High school graduation',
    place: 'Ecole Sacré-Cœur Antanimena, Madagascar',
    period: '2016-2019',
    description: 'Graduated from high school.',
  },
  {
    title: 'Civil Engineering, then Information Technology',
    place: 'Conservatoire National des Arts et Métiers, Madagascar',
    description: 'Started in Building and Public Works, then moved to Information Technology.',
    period: '2019-2025',
  },
  {
    title: 'Computer Science AI and Machine Learning',
    place: 'Sharda University, India',
    description: 'Studied at Sharda University.',
    period: '2025-2026',
  },
  {
    title: 'Hotel receptionist Volunteering',
    place: 'Malaysia',
    description: 'Volunteered internationally.',
    period: 'October 2026 - November 2026',
  },
  {
    title: 'Volunteering (current)',
    place: 'Cambodia',
    description: 'Currently volunteering as an English Teacher while on a gap year.',
  },
  {
    title: 'Learning web development',
    place: 'Online',
    description: 'Learning HTML, CSS and JavaScript with The Odin Project, and building this portfolio.',
    period: '2026-present',
  },
]
