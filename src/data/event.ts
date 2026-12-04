// All event content lives here. Values marked TODO are placeholders —
// replace them with the real details before going live.

export const EVENT = {
  name: 'HACKTOPUS',
  edition: '2027',
  tagline: 'The code must flow.',
  organizer: 'GDG on Campus · GLA University',
  venue: 'GLA University, Mathura', // TODO: exact hall / block
  // TODO: confirm start time (IST)
  startsAt: '2027-02-15T08:00:00+05:30',
  endsAt: '2027-02-16T20:00:00+05:30',
  dateLabel: '15–16 Feb 2027',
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
  { value: 36, suffix: ' hrs', label: 'in the desert' },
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
    subtitle: 'Day 1 · Into the desert',
    items: [
      { time: '07:00', title: 'Check-in', detail: 'ID verification, swag kits and table allotment.' },
      { time: '07:30', title: 'Opening ceremony', detail: 'Welcome from the GDG team, rules and problem statements.' },
      { time: '08:00', title: 'Hacking starts', detail: 'The 36-hour clock starts. Mentors walk the floor.' },
      { time: '11:00', title: 'Workshop · Gemini API', detail: 'Hands-on session on building with Google AI.' },
      { time: '13:00', title: 'Lunch', detail: 'Refuel. The desert is long.' },
      { time: '17:00', title: 'Mentor round 1', detail: 'Check your idea and scope with the mentors.' },
      { time: '20:30', title: 'Dinner', detail: 'Water discipline optional. Food is not.' },
      { time: '23:59', title: 'Midnight break', detail: 'Snacks, games and a breather before the night shift.' },
    ],
  },
  {
    day: '16 Feb',
    subtitle: 'Day 2 · Ride the worm',
    items: [
      { time: '03:00', title: '3 AM refuel', detail: 'Coffee run and a quiet zone for anyone who needs a nap.' },
      { time: '08:00', title: 'Breakfast', detail: 'The sun rises over Arrakis.' },
      { time: '12:00', title: 'Mentor round 2', detail: 'Progress review and pitch tips.' },
      { time: '13:00', title: 'Lunch', detail: 'Last proper meal before the final push.' },
      { time: '20:00', title: 'Code freeze', detail: '36 hours up. Submissions close, hands off keyboards.' },
      { time: '20:30', title: 'Demos & judging', detail: 'Each team presents to the judges.' },
      { time: '22:30', title: 'Winners announced', detail: 'Prizes, closing words, photos.' },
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
  { q: 'Can I start building before the event?', a: 'Ideation is fine, but all code must be written during the 36 hours. Repos are checked.' },
  { q: 'Is it overnight?', a: 'Yes. It runs for 36 hours straight, with a quiet zone for naps and food through the night.' },
  { q: 'What should I bring?', a: 'Laptop, chargers, college ID, a sleeping bag if you like, and an unreasonable amount of ambition.' },
  { q: 'How is judging done?', a: 'Innovation, technical depth, design, impact and pitch — each scored by a panel of industry and faculty judges.' },
]

export const SPONSORS = ['Your Brand Here', 'Sponsor Slot', 'Sponsor Slot', 'Sponsor Slot', 'Sponsor Slot', 'Sponsor Slot'] // TODO

export const MARQUEE = [
  '15–16 FEB 2027',
  '36 HOURS',
  '₹1L+ IN PRIZES',
  'FREE FOOD',
  'MENTORS',
  'WORKSHOPS',
  'SWAG',
  'THE CODE MUST FLOW',
]
