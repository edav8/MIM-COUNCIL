/**
 * What's on — the cohort calendar shown on the homepage.
 *
 * THIS IS THE ONLY PLACE EVENT DATES LIVE. Edit this file and the homepage
 * updates; you never need to touch app/page.tsx to change, add or remove one.
 *
 * Fields:
 *   when      what the cohort reads, e.g. 'Sat 7 Nov · 21:00–01:00'
 *   sortKey   YYYY-MM-DD, used only for ordering. Past events drop off on their own.
 *   title     the event name
 *   where     venue, or '' to leave it out
 *   note      one short line; say when something is unconfirmed rather than guessing
 *   href      a link to open, or undefined for no link
 *   cta       the link's label, e.g. 'Tickets'
 *   group     'cohort' (everyone) or 'careers' (CDC / recruiting)
 */
export type CohortEvent = {
  /** e.g. 'Weekly' — shown as a tag so a dated row still reads as recurring. */
  repeats?: string;
  when: string;
  sortKey: string;
  title: string;
  where?: string;
  note?: string;
  href?: string;
  cta?: string;
  /** The club's WhatsApp invite, from its official Canvas club page. Shown as "Join the WhatsApp". */
  whatsapp?: string;
  group: 'cohort' | 'careers';
  /** Which pillar colour the row uses. Defaults from `group` when left out. */
  pillar?: 'academic' | 'student-life' | 'careers' | 'wellbeing';
  /**
   * A weekly session. `weekday` is 0=Sunday … 6=Saturday. The date shown rolls
   * forward to the next occurrence, so a weekly fixture does not disappear the
   * day after its first one — which is exactly what happened to rugby training.
   * `until` ends the series, e.g. when the season does.
   */
  repeat?: { weekday: number; until?: string };
};

/** The date an event next falls on: its own, or the next occurrence if weekly. */
export function nextDate(e: CohortEvent, today = new Date()): string | null {
  if (!e.repeat) return e.sortKey;
  const from = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()),
  );
  const start = new Date(`${e.sortKey}T00:00:00Z`);
  const base = start > from ? start : from;
  const shift = (e.repeat.weekday - base.getUTCDay() + 7) % 7;
  const next = new Date(base.getTime() + shift * 86400000);
  const iso = next.toISOString().slice(0, 10);
  if (e.repeat.until && iso > e.repeat.until) return null;
  return iso;
}

/**
 * Category colours, taken from The Salamanders brand guide.
 *
 *   accent  the text shade — borders, and large bold words only. The guide
 *           warns it is about 3:1 on white, so never for small text.
 *   fill    the chip/tag colour, used with ink text on top.
 *   tint    a pale version of the fill, for hover and soft backgrounds.
 */
export const pillarColours = {
  academic: { accent: '#429EC5', fill: '#93D5F6', tint: '#E9F6FD', label: 'Academic' },
  'student-life': { accent: '#E07927', fill: '#F28B32', tint: '#FDEEDE', label: 'Student Life' },
  careers: { accent: '#B49400', fill: '#FED812', tint: '#FFF8DA', label: 'Careers' },
  wellbeing: { accent: '#CF7185', fill: '#F6ADAF', tint: '#FDEEEF', label: 'Well Being' },
} as const;

/** An event's pillar: explicit if set, otherwise implied by its group. */
export function pillarOf(e: CohortEvent) {
  return e.pillar ?? (e.group === 'careers' ? 'careers' : 'student-life');
}

export const events: CohortEvent[] = [
  {
    when: 'Wed 4 Nov · 19:00–21:00',
    sortKey: '2026-11-04',
    title: 'From zero to Claude Code (and Codex)',
    where: 'DT1',
    note: 'First of the AI workshops, run by Cam and Will. For beginners — bring your laptop. Free, but the tools may need a paid plan. More advanced sessions later.',
    href: 'https://luma.com/9lzvjukl',
    cta: 'Sign up',
    group: 'cohort',
    pillar: 'academic',
  },
  {
    when: 'Wed 4 Nov · 23:00–03:00',
    sortKey: '2026-11-04',
    title: 'MIM Night Round 2',
    where: 'Mecano, Fontainebleau',
    note: 'One drink included, our DJs, no phones. Tickets on Shotgun, PIN MIM2028 — no door sales.',
    href: 'https://shotgun.live/events/mim-28-mecano-part-2',
    cta: 'Tickets',
    group: 'cohort',
  },
  {
    when: 'Mon 9 Nov · 19:30–21:00',
    repeats: 'Weekly',
    sortKey: '2026-11-09',
    title: 'Rugby — Gents’ training',
    where: 'Pitch with lights',
    note: 'INSEAD Rugby Club. 50 places a session, 25 MBAs and 25 MIMs. No experience needed.',
    repeat: { weekday: 1 },
    whatsapp: 'https://chat.whatsapp.com/IiT4npYdMwL5IW6106f60O',
    group: 'cohort',
  },
  {
    when: 'Thu 5 Nov · 20:00–21:30',
    repeats: 'Weekly',
    sortKey: '2026-11-05',
    title: 'Rugby — Ladies’ training, then Mimi’s',
    where: 'Pitch with lights, then Mimi’s',
    note: 'Free-flow wine, beer and pizza at Mimi’s afterwards. Tackling negotiable, enthusiasm mandatory.',
    repeat: { weekday: 4 },
    whatsapp: 'https://chat.whatsapp.com/IiT4npYdMwL5IW6106f60O',
    group: 'cohort',
  },
  {
    when: 'All November',
    sortKey: '2026-11-30',
    title: 'Movember',
    note: 'Shave, take a clean picture, and the best moustache wins at the end of the month.',
    group: 'cohort',
  },
  {
    when: 'Wed 4 Nov · 19:00',
    sortKey: '2026-11-04',
    title: 'Silly Pitches Evening',
    where: 'Amphi Forster',
    note: 'Acting & Improv Club. Open to the whole cohort.',
    group: 'cohort',
  },
  {
    when: 'Sat 7 Nov · 21:00–01:00',
    sortKey: '2026-11-07',
    title: 'MIM Diwali 2026',
    where: 'La Nef, 1 Rue du Sergent Perrier, Fontainebleau',
    note: 'Bollywood, rangoli and diyas, sparklers and sweets. Indian attire encouraged, BYOB. €10.',
    href: 'https://www.helloasso.com/associations/mim-council-insead/evenements/mim-diwali-2026',
    cta: 'Tickets',
    group: 'cohort',
  },
  {
    when: 'Every Tuesday · 19:00–21:00',
    sortKey: '2026-11-10',
    title: 'Music Club jamming session',
    where: 'The Mews, South Wing',
    note: 'Play, sing, or just come and hang out.',
    repeat: { weekday: 2 },
    group: 'cohort',
  },
  {
    when: 'Tue 17 Nov · 19:00',
    sortKey: '2026-11-17',
    title: 'Random Dinners',
    where: 'At the hosts’ homes',
    note: 'MIMs, MBAs, PhDs and faculty, matched into small dinners. Sign up as host or guest — SIGN-UP CLOSES WED 11 NOV, 23:59. Seats are limited and hosts get priority.',
    href: 'https://forms.cloud.microsoft/e/uAdbMtTUZk',
    cta: 'Sign up',
    group: 'cohort',
  },
  {
    when: 'Sat 21 Nov · 15:15–16:15',
    sortKey: '2026-11-21',
    title: 'INSEAD Open Day — volunteers wanted',
    where: 'Campus',
    note: 'Campus tours 15:15–15:45 and a MIM panel 15:45–16:15. Guides and three panellists needed — speak to Antoine.',
    group: 'cohort',
  },
  {
    when: 'Mon 9 Nov · 19:15–20:15',
    sortKey: '2026-11-09',
    title: 'BCG Case Cracking Workshop',
    where: 'Virtual',
    note: 'What BCG looks for in interviews, plus a live case with BCG consultants.',
    href: 'https://bcg.eightfold.ai/events/candidate/landing?plannedEventId=5erDlkqRl',
    cta: 'Register',
    group: 'careers',
  },
  {
    when: 'Tue 10 Nov · 12:30–13:30',
    sortKey: '2026-11-10',
    title: 'INSEAD CEO Series — Peter Singer',
    where: 'On campus',
    note: 'Effective altruism, global poverty, business ethics. Two MIMs also get a small-group meeting at 15:30 — email audrey.cornolle@insead.edu with your CV, first come first served.',
    group: 'careers',
  },
  {
    when: 'Tue 17 Nov · 15:00–16:00',
    sortKey: '2026-11-17',
    title: 'Bain Virtual Panel',
    where: 'Virtual',
    note: 'INSEAD alumni and current Bain Associate Consultants on the AC and ACI roles.',
    href: 'https://www.bain.com/careers/work-with-us/recruiting-events/view-event-description/?eventid=112090',
    cta: 'Join',
    group: 'careers',
  },
  {
    when: 'Thu 19 Nov · 20:00',
    sortKey: '2026-11-19',
    title: 'The Salamander Grill — Filippo Principi, L’Oréal',
    where: 'Paris',
    note: 'One table, a handful of MIMs, one industry leader. Six seats, €15 plus your own meal. To apply send a CV and a one-minute video BY TUE 10 NOV.',
    href: 'https://forms.gle/wRrYrwE65BQJKioC9',
    cta: 'Apply for a seat',
    group: 'careers',
  },
  {
    when: 'Sun 22 Nov',
    sortKey: '2026-11-22',
    title: 'Bain Lead to Inspire Masterclass — applications close',
    note: 'Mentorship and monthly case workshops Jan–May 2027, with an interview invitation at the end. No consulting experience needed.',
    href: 'https://www.bain.com/careers/work-with-us/internships-programs/masterclass/',
    cta: 'Apply',
    group: 'careers',
  },
  {
    when: 'Fri 27 Nov · 10:00 or 14:00',
    sortKey: '2026-11-27',
    title: 'BCG Open Door on Recruitment',
    where: 'E1 and E3 at 10:00, E2 at 14:00',
    note: 'Recruitment process, language requirements and office choices.',
    href: 'https://www.signupgenius.com/go/MIM28-E1-E3Coffeechat-BCG-27Nov',
    cta: 'Sign up',
    group: 'careers',
  },
  {
    when: 'Mon 16 – Fri 20 Nov',
    sortKey: '2026-11-16',
    title: 'Cultural Festival',
    note: 'A week of the cohort’s cultures. Sign-ups have closed.',
    group: 'cohort',
  },
  {
    when: 'Thu 26 Nov · 17:00–20:00',
    sortKey: '2026-11-26',
    title: 'International Food Festival',
    where: 'Second floor',
    note: 'Dishes and drinks from around the world, cooked by your classmates.',
    href: 'https://www.helloasso.com/associations/mim-council-insead/evenements/mim-international-food-festival-2026',
    cta: 'Tickets',
    group: 'cohort',
  },
  {
    when: 'Thu 26 Nov · 20:00',
    sortKey: '2026-11-26',
    title: 'Movember Night — Rugby × RCLG × Vinsead',
    where: 'Château Victoire, 7 Bd Magenta',
    note: 'Moustache fashion show and bubbles, raising funds for men’s health. Dress code 70s, fake moustaches provided. €15, limited capacity.',
    href: 'https://forms.gle/Li5yQ4LD1xHf3yKe6',
    cta: 'Tickets',
    group: 'cohort',
  },
  {
    when: 'Tue 8 Dec · 18:30',
    sortKey: '2026-12-08',
    title: 'Ski Trip Kick-Off',
    where: 'Amphi Rubeli',
    note: 'Rooms, events and the week day by day, for everyone going to Les Ménuires. Big surprise at the end.',
    group: 'cohort',
  },
  {
    when: 'Sat 12 Dec · 19:00',
    sortKey: '2026-12-12',
    title: 'Winter Gala Dinner',
    where: 'Le Cercle, Blue Ocean Strategy Building',
    note: 'Theme: Jewels. Black tie. Ticket sales are now closed — see you there!',
    href: 'https://www.helloasso.com/associations/mim-council-insead/evenements/mim-winter-gala-dinner-2026',
    cta: 'Tickets',
    group: 'cohort',
  },
  {
    when: 'Sign up by Sat 5 Dec',
    sortKey: '2026-12-05',
    title: 'Secret Santa',
    note: 'Whole cohort. €20 max. The exchange is during the practicals; date and venue to be confirmed.',
    href: 'https://forms.cloud.microsoft/e/4kXs7d6EwM',
    cta: 'Sign up',
    group: 'cohort',
  },
  {
    when: 'Wed 9 Dec · from 18:30',
    sortKey: '2026-12-09',
    title: 'Christmas Mulled Wine',
    where: "Freddy's",
    note: 'Discounted mulled wine after the practicals. Christmas karaoke is also in the plans — watch for the poll. Questions: text Manuel.',
    group: 'cohort',
  },
  {
    when: 'Thu 10 Dec',
    sortKey: '2026-12-10',
    title: "All-MIM Mimi's",
    where: "Mimi's",
    note: 'The last Mimi’s of 2026, open to everyone: all-you-can-eat pizza and beer for €20. Time and details to come.',
    group: 'cohort',
  },
  {
    when: 'Fri 11 Dec · from 18:30',
    sortKey: '2026-12-11',
    title: 'Christmas Movie Night',
    where: 'A DT room on campus (to be confirmed)',
    note: 'After the practicals. Movie to be chosen. Questions: text Manuel.',
    group: 'cohort',
  },
  {
    when: 'Tue 15 Dec · from 18:30',
    sortKey: '2026-12-15',
    title: 'Gingerbread Decorating Workshop',
    note: 'Decorate gingerbread cookies and houses. Limited places — more details next week.',
    group: 'cohort',
  },
  {
    when: 'From Mon 4 Jan 2027',
    sortKey: '2027-01-04',
    title: 'Ski Trip — Les Ménuires',
    note: 'Sold out. Join the waiting list on the trip site.',
    href: 'https://edav8.github.io/insead-ski-trip/',
    cta: 'Trip site',
    group: 'cohort',
  },
  {
    when: 'Tue 10 – Thu 12 Nov · evenings',
    sortKey: '2026-11-10',
    title: 'LatAm Career Fair',
    where: 'Virtual',
    note: 'Multi-school. Shopee, World Bank, Itaú, Intercorp, McKinsey, Uber, J&J, Hilti, Monitor Deloitte, Mastercard, MACA. Register on CareerGlobe.',
    group: 'careers',
  },
  {
    when: 'Thu 12 Nov · 12:45–13:30',
    sortKey: '2026-11-12',
    title: 'MIM28: FS & Trends Session',
    where: 'Zoom',
    note: 'Career Development Centre. Registration closes 11:45.',
    group: 'careers',
  },
  {
    when: 'Thu 12 Nov · 16:00–18:00',
    sortKey: '2026-11-12',
    title: 'MIM28: Brand & Pitch Tutorial',
    where: 'Amphi MBA90D',
    note: 'Career Development Centre, on campus. Registration closes the night before.',
    group: 'careers',
  },
  {
    when: 'Thu 12 Nov · 13:30',
    sortKey: '2026-11-12',
    title: 'L’Oréal Brandstorm Competition — Q&A',
    where: 'Virtual',
    group: 'careers',
  },
  {
    when: 'Thu 19 Nov · 11:00–17:00',
    sortKey: '2026-11-19',
    title: 'MIM Virtual Career Fair',
    where: 'Virtual',
    note: 'Tata Group, Gebr. Heinemann, Prophet, Syensqo, OECD, Philips, Simon-Kucher. One company an hour — register per session on CareerGlobe.',
    group: 'careers',
  },
  {
    when: 'Sat 21 Nov · 09:00',
    sortKey: '2026-11-21',
    title: 'J.P. Morgan — info session',
    where: 'Virtual',
    group: 'careers',
  },
  {
    when: 'Tue 24 Nov · 18:00–20:00',
    sortKey: '2026-11-24',
    title: 'Reach Capital — company visit',
    where: 'Paris',
    note: 'Registration closes Sun 15 Nov — nine days before the visit.',
    group: 'careers',
  },
  {
    when: 'Thu 26 Nov · 16:00–16:45',
    sortKey: '2026-11-26',
    title: 'BCG — recruitment info session & Q&A',
    where: 'FBL, Amphi DT2',
    note: 'Registration closes the night before.',
    group: 'careers',
  },
  {
    when: 'Tue 3 Nov · 12:30',
    sortKey: '2026-11-03',
    title: 'INSEAD CEO Series — Daniele Schillaci, CEO of Brembo',
    where: 'On campus',
    group: 'careers',
  },
  {
    when: 'Wed 4 Nov · 09:30',
    sortKey: '2026-11-04',
    title: 'Noritual Lab — virtual session',
    note: 'Part of the Virtual Career Fair. Register on CareerGlobe.',
    group: 'careers',
  },
  {
    when: 'Thu 19 Nov · 09:00–11:00',
    sortKey: '2026-11-19',
    title: 'Louis Vuitton Horizon Graduate Programme — info session',
    where: 'On campus',
    note: 'Registration closes at the start.',
    group: 'careers',
  },
];

/**
 * Events happening within the next `days` days, for the "coming up" strip on the
 * homepage. Month-precision and recurring entries are included when their date
 * falls in range, which is what you want for a weekly session.
 */
export function withinDays(group: CohortEvent['group'], days = 3, today = new Date()) {
  const from = today.toISOString().slice(0, 10);
  const until = new Date(today.getTime() + days * 86400000).toISOString().slice(0, 10);
  return events
    .filter((e) => e.group === group)
    .map((e) => [e, nextDate(e, today)] as const)
    .filter(([, d]) => d !== null && d >= from && d <= until)
    .sort((a, b) => a[1]!.localeCompare(b[1]!))
    .map(([e]) => e);
}

/** Group a list of events by calendar month, in order, for a month-by-month calendar. */
export function byMonth(list: CohortEvent[], today = new Date()) {
  const months = new Map<string, CohortEvent[]>();
  for (const ev of list) {
    const key = (nextDate(ev, today) ?? ev.sortKey).slice(0, 7);
    if (!months.has(key)) months.set(key, []);
    months.get(key)!.push(ev);
  }
  return [...months.entries()].map(([key, events]) => ({
    key,
    label: new Date(`${key}-01T12:00:00Z`).toLocaleDateString('en-GB', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }),
    events,
  }));
}

/** Events still ahead of `today`, earliest first. */
export function upcoming(group: CohortEvent['group'], today = new Date()) {
  const cutoff = today.toISOString().slice(0, 10);
  return events
    .filter((e) => e.group === group)
    .map((e) => [e, nextDate(e, today)] as const)
    .filter(([, d]) => d !== null && d >= cutoff)
    .sort((a, b) => a[1]!.localeCompare(b[1]!))
    .map(([e]) => e);
}
