export interface JourneyStep {
  title: string
  place: string
  description: string
  period?: string
}

export const journey: JourneyStep[] = [
  {
    title: 'High school graduation',
    place: 'Madagascar',
    period: '2019',
    description: 'Graduated from high school.',
  },
  {
    title: 'Building and Public Works, then Information Technology',
    place: 'CNAM, Madagascar',
    description: 'Started in Building and Public Works, then moved to Information Technology.',
  },
  {
    title: 'University studies',
    place: 'Sharda University, India',
    description: 'Studied at Sharda University.',
  },
  {
    title: 'Volunteering',
    place: 'Malaysia',
    description: 'Volunteered internationally.',
  },
  {
    title: 'Volunteering (current)',
    place: 'Cambodia',
    description: 'Currently volunteering while on a gap year.',
  },
  {
    title: 'Learning web development',
    place: 'Online',
    description: 'Learning HTML, CSS and JavaScript with The Odin Project, and building this portfolio.',
  },
]
