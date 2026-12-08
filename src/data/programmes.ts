export interface ProgrammeSession {
  date: string;
  activity: string;
  bookTitle?: string;
  secondaryTitle?: string;
  facilitator?: string;
}

export interface ProgrammeContact {
  heading: string;
  name: string;
  email?: string;
  phone?: string;
  phoneHref?: string;
}

export interface UpcomingProgramme {
  id: string;
  locationHeader: string;
  sessions: ProgrammeSession[];
  contact?: ProgrammeContact;
}

/**
 * Upcoming PSP workshops, lectures, training cycles, and activities.
 * When non-empty, the "Upcoming Programmes & Activities" button automatically
 * appears on the front page across all language versions (EN, ΕΛ, RU).
 */
export const UPCOMING_PROGRAMMES: UpcomingProgramme[] = [
  {
    id: 'st-petersburg-dec-2026',
    locationHeader: 'ST. PETERSBURG, RUSSIA',
    sessions: [
      {
        date: '18 December 2026',
        activity: 'Lecture & Book Presentation by the author, Petros Theodorou',
        bookTitle: "The Shadow: Our Companion Through Life's Journey",
        secondaryTitle: 'Тень. Наш молчаливый спутник на жизненном пути',
      },
      {
        date: '19–20 December 2026',
        activity: 'In-Person 18-Hour Experiential Workshop on "The Shadow"',
        facilitator: 'Facilitated by Petros Theodorou',
      },
    ],
    contact: {
      heading: 'Information for both events\n& workshop registration:',
      name: 'Eka Kaznina',
      email: 'kazninaeka@gmail.com',
      phone: '+7 921 932-92-15',
      phoneHref: 'tel:+79219329215',
    },
  },
];
