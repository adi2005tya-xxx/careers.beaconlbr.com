import { z } from 'zod'

export const CAPTAIN_CITIES = [
  { value: 'PUNE', label: 'Pune' },
  { value: 'MUMBAI', label: 'Mumbai' },
  { value: 'OTHER', label: 'Other' },
] as const

export const CAPTAIN_REACH = [
  { value: 'UNDER_100', label: 'Under 100' },
  { value: 'FROM_100_TO_300', label: '100 – 300' },
  { value: 'FROM_300_TO_500', label: '300 – 500' },
  { value: 'OVER_500', label: '500+' },
] as const

export const CAPTAIN_HOURS = [
  { value: 'H2_4', label: '2 – 4 hours' },
  { value: 'H4_6', label: '4 – 6 hours' },
  { value: 'H6_PLUS', label: '6+ hours' },
] as const

export const CAPTAIN_TRIP_TYPES = ['Treks', 'Camping', 'Beach trips', 'Long trips', 'Pilgrimages'] as const

const CITY_VALUES = CAPTAIN_CITIES.map(c => c.value) as [string, ...string[]]
const REACH_VALUES = CAPTAIN_REACH.map(r => r.value) as [string, ...string[]]
const HOURS_VALUES = CAPTAIN_HOURS.map(h => h.value) as [string, ...string[]]

export const MAX_WHY_LENGTH = 500

// Server-side source of truth, also reused by the form in the browser.
export const captainSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required').max(200),
  collegeName: z.string().trim().min(1, 'College name is required').max(300),
  courseAndYear: z.string().trim().min(1, 'Course and year is required').max(200),
  city: z.enum(CITY_VALUES, { error: 'Select your city' }),
  whatsapp: z.string().trim().min(7, 'Enter a valid WhatsApp number').max(20),
  email: z.string().trim().min(1, 'Email is required').email('Enter a valid email address').max(254),
  instagram: z.string().trim().max(100).optional().default(''),
  clubs: z.string().trim().max(300).optional().default(''),
  studentsReach: z.enum(REACH_VALUES, { error: 'Select roughly how many students you can reach' }),
  organisedBefore: z.string().trim().max(500).optional().default(''),
  tripInterests: z.array(z.enum(CAPTAIN_TRIP_TYPES)).max(CAPTAIN_TRIP_TYPES.length).optional().default([]),
  hoursPerWeek: z.enum(HOURS_VALUES, { error: 'Select how many hours a week you can give' }),
  whyCaptain: z.string().trim().min(1, 'Please tell us why you want to be a Campus Captain').max(MAX_WHY_LENGTH),

  agreedGuidelines: z.literal(true, { error: "Please agree to share trips only through official Beacon links and follow Beacon's guidelines" }),

  // Honeypot - same approach as the internship form: never rejected at the schema level.
  honeypot: z.string().max(500).optional().default(''),
})

export type CaptainInput = z.infer<typeof captainSchema>
