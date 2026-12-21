export type Month =
  | 'Jan' | 'Feb' | 'Mar' | 'Apr' | 'May' | 'Jun'
  | 'Jul' | 'Aug' | 'Sep' | 'Oct' | 'Nov' | 'Dec'

export interface TripDay {
  day: number
  title: string
  description: string
}

export interface Trip {
  /** URL id, e.g. "manali-snow-camp" */
  slug: string
  name: string
  destination: string
  /** Equals itinerary.length */
  days: number
  /** Whole rupees */
  pricePerStudentInr: number
  /** Months the trip runs */
  months: Month[]
  /** Shown as "Ages 12–15" */
  ageGroup: { min: number; max: number }
  summary: string
  highlights: string[]
  /** The day-by-day plan */
  itinerary: TripDay[]
  /** What is included */
  included: string[]
  image: { src: string; alt: string }
  featured?: boolean
}
