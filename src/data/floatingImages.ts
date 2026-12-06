export interface FloatingPhoto {
  src: string
  alt: string
  position: string
  width: number
  rotate: number
  distance: number
  duration: number
  delay: number
  depth: number
}

export const floatingPhotos: FloatingPhoto[] = [
  {
    src: `${import.meta.env.BASE_URL}images/floating/photo-1.jpg`,
    alt: 'Photo from my journey',
    position: 'right-[8%] top-12',
    width: 200,
    rotate: 3,
    distance: 14,
    duration: 5,
    delay: 0,
    depth: 40,
  },
  {
    src: `${import.meta.env.BASE_URL}images/floating/photo-2.jpg`,
    alt: 'Photo from my journey',
    position: 'right-[28%] top-72',
    width: 160,
    rotate: 4,
    distance: 10,
    duration: 6,
    delay: 0.4,
    depth: 70,
  },
  {
    src: `${import.meta.env.BASE_URL}images/floating/photo-3.jpg`,
    alt: 'Photo from my journey',
    position: 'right-[6%] bottom-16',
    width: 180,
    rotate: 2,
    distance: 12,
    duration: 7,
    delay: 0.8,
    depth: 30,
  },
]
