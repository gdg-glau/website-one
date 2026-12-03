// All event content lives here. Values marked TODO are placeholders —
// replace them with the real details before going live.

export const EVENT = {
  name: 'HACKTOPUS',
  edition: '2027',
  tagline: 'The code must flow.',
  organizer: 'GDG on Campus · GLA University',
  venue: 'GLA University, Mathura', // TODO: exact hall / block
  // TODO: confirm start time (IST)
  startsAt: '2027-02-15T09:00:00+05:30',
  dateLabel: '15 Feb 2027',
  // Flip to true when sign-ups open. While false, every Register button shows
  // "Sign-ups opening soon" and /register shows a notice instead of the form.
  registrationOpen: false,
  registerUrl: '', // TODO: Devfolio / Google Form link. Empty = use the built-in /register page.
  contactEmail: 'gdg@gla.ac.in', // TODO: confirm address
  // GLA University's official profiles (from the structured data on gla.ac.in)
  socials: [
    { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/glauniv/' },
    { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/school/gla-university/' },
    { id: 'x', label: 'X', href: 'https://x.com/glauniv' },
    { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/@GLAUniversity' },
    { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/glauniv' },
  ],
} as const

export type SocialId = (typeof EVENT.socials)[number]['id']

export const STATS = [
  { value: 15, suffix: ' Feb', label: 'one day in the desert' },
  { value: 500, suffix: '+', label: 'hackers' }, // TODO
  { value: 1, prefix: '₹', suffix: 'L+', label: 'in prizes' }, // TODO
  { value: 4, suffix: '', label: 'max team size' },
]

export interface ScheduleItem {
  time: string
  title: string
  detail: string
}

// TODO: confirm timings
export const SCHEDULE: { day: string; subtitle: string; items: ScheduleItem[] }[] = [
  {
    day: '15 Feb',
    subtitle: 'Hack day',
    items: [
      { time: '08:00', title: 'Check-in', detail: 'ID verification, swag kits handed out.' },
      { time: '09:00', title: 'Opening ceremony', detail: 'Welcome from the GDG team, rules and problem statements.' },
      { time: '09:30', title: 'Hacking starts', detail: 'Mentors walk the floor all day.' },
      { time: '12:00', title: 'Workshop · Gemini API', detail: 'Hands-on session on building with Google AI.' },
      { time: '13:00', title: 'Lunch', detail: 'Refuel. The desert is long.' },
      { time: '15:00', title: 'Mentor check-in', detail: 'Progress review and pitch tips.' },
      { time: '18:00', title: 'Code freeze', detail: 'Submissions close. Hands off keyboards.' },
      { time: '18:30', title: 'Demos & judging', detail: 'Each team presents to the judges.' },
      { time: '20:30', title: 'Winners announced', detail: 'Prizes, closing words, photos.' },
    ],
  },
]

export const PRIZES = [
  { rank: 'Kwisatz Haderach', place: '1st', amount: '₹50,000', perks: ['Winner trophy', 'Google swag', 'Fast-track interviews*'] },
  { rank: 'Naib of Sietch', place: '2nd', amount: '₹30,000', perks: ['Runner-up trophy', 'Swag kits', 'Cloud credits'] },
  { rank: 'Sandrider', place: '3rd', amount: '₹20,000', perks: ['Medals', 'Swag kits', 'Cloud credits'] },
] // TODO: real amounts & perks

export const SPECIAL_PRIZES = [
  { title: 'Best Use of Google Tech', detail: 'Gemini, Firebase, Flutter, Cloud — make Google proud.' },
  { title: 'Best First-Year Team', detail: 'For the young Fremen braving their first storm.' },
  { title: 'Best All-Women Team', detail: 'Honoring the Bene Gesserit of code.' },
  { title: 'Crowd Favourite', detail: 'Voted by every hacker in the sietch.' },
]

export const FAQS = [
  { q: 'Who can participate?', a: 'Any college student with a valid ID. Teams of 2–4 members. Cross-college teams are welcome.' },
  { q: 'Is there a registration fee?', a: 'None. Food, drinks, Wi-Fi and a place to sleep are on us — just bring your laptop and charger.' },
  { q: 'Do I need to be an expert?', a: 'Not at all. Mentors and workshops are there to help first-timers ride their first worm.' },
  { q: 'Can I start building before the event?', a: 'Ideation is fine, but all code must be written on the day. Repos are checked.' },
  { q: 'What should I bring?', a: 'Laptop, chargers, college ID, a sleeping bag if you like, and an unreasonable amount of ambition.' },
  { q: 'How is judging done?', a: 'Innovation, technical depth, design, impact and pitch — each scored by a panel of industry and faculty judges.' },
]

export const SPONSORS = ['Your Brand Here', 'Sponsor Slot', 'Sponsor Slot', 'Sponsor Slot', 'Sponsor Slot', 'Sponsor Slot'] // TODO

export const MARQUEE = [
  '15 FEB 2027',
  '₹1L+ IN PRIZES',
  'FREE FOOD',
  'MENTORS',
  'WORKSHOPS',
  'SWAG',
  'THE CODE MUST FLOW',
]
