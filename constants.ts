import { DayPlan } from './types';

export const ITINERARY_DATA: DayPlan[] = [
  {
    id: 'day1',
    date: 'Dec 7 (Sat)',
    title: 'Historic Mexico City',
    summary: 'Dive deep into the Aztec roots and colonial history in the heart of the city.',
    highlights: ['Zócalo', 'Templo Mayor', 'Bellas Artes', 'Torre Latinoamericana'],
    items: [
      {
        id: 'd1-1',
        time: '9:30 AM',
        title: 'Start at Zócalo',
        description: 'Take Uber or Metro Line 2 to Zócalo. Visit the National Palace (Diego Rivera Murals) and Metropolitan Cathedral.',
        type: 'sight',
        locationName: 'Zocalo Mexico City'
      },
      {
        id: 'd1-2',
        time: '11:00 AM',
        title: 'Templo Mayor',
        description: 'Explore the ancient Aztec ruins right next to the cathedral.',
        type: 'sight',
        locationName: 'Museo del Templo Mayor',
        tips: ['Entrance fee required', 'Great museum onsite']
      },
      {
        id: 'd1-3',
        time: '12:15 PM',
        title: 'Walk to Bellas Artes',
        description: 'A 10-12 min walk through Madero Street. Admire the architecture.',
        type: 'transport',
        locationName: 'Palacio de Bellas Artes'
      },
      {
        id: 'd1-4',
        time: '1:30 PM',
        title: 'Lunch',
        description: 'Traditional Mexican lunch nearby.',
        type: 'food',
        locationName: 'El Cardenal',
        tips: ['Try El Cardenal or Sanborns Casa de los Azulejos']
      },
      {
        id: 'd1-5',
        time: '3:00 PM',
        title: 'Torre Latinoamericana',
        description: 'Go to the top for a 360° view of the city.',
        type: 'sight',
        locationName: 'Torre Latinoamericana'
      },
      {
        id: 'd1-6',
        time: '7:30 PM',
        title: 'Lucha Libre (Optional)',
        description: 'Experience the famous Mexican wrestling at Arena México.',
        type: 'sight',
        locationName: 'Arena México',
        tips: ['Take an Uber for safety at night']
      }
    ]
  },
  {
    id: 'day2',
    date: 'Dec 8 (Sun)',
    title: 'Teotihuacán Pyramids',
    summary: 'A journey to the City of the Gods followed by a relaxing evening.',
    highlights: ['Pyramid of the Sun', 'Pyramid of the Moon', 'Reforma Avenue'],
    items: [
      {
        id: 'd2-1',
        time: '8:00 AM',
        title: 'Bus to Teotihuacán',
        description: 'Head to Terminal del Norte (Metro Line 5). Look for "Autobuses Teotihuacán".',
        type: 'transport',
        locationName: 'Terminal Central de Autobuses del Norte',
        tips: ['Buses run every 15 mins', 'Round trip ~$8-10 CAD']
      },
      {
        id: 'd2-2',
        time: '9:30 AM',
        title: 'Explore Teotihuacán',
        description: 'Climb or view the Sun and Moon Pyramids. Walk the Avenue of the Dead.',
        type: 'sight',
        locationName: 'Teotihuacan Pyramids',
        tips: ['Bring water & hat', 'No shade available']
      },
      {
        id: 'd2-3',
        time: '4:00 PM',
        title: 'Walk Reforma Avenue',
        description: 'Return to city. Get dropped near Angel of Independence.',
        type: 'sight',
        locationName: 'The Angel of Independence'
      },
      {
        id: 'd2-4',
        time: '6:00 PM',
        title: 'Dinner near Reforma',
        description: 'Casual dining after a long day.',
        type: 'food',
        locationName: 'La Casa de Toño',
        tips: ['Try Pozole at La Casa de Toño', 'Or Tacos at El Califa']
      }
    ]
  },
  {
    id: 'day3',
    date: 'Dec 9 (Mon)',
    title: 'Chapultepec & Polanco',
    summary: 'Royalty, history, and luxury dining in the greenest part of the city.',
    highlights: ['Chapultepec Castle', 'Anthropology Museum', 'Polanco'],
    items: [
      {
        id: 'd3-1',
        time: '9:00 AM',
        title: 'Chapultepec Castle',
        description: 'Take Uber to the park. Walk up to the only royal castle in the Americas.',
        type: 'sight',
        locationName: 'Chapultepec Castle'
      },
      {
        id: 'd3-2',
        time: '12:15 PM',
        title: 'Anthropology Museum',
        description: 'One of the most important museums in the world.',
        type: 'sight',
        locationName: 'Museo Nacional de Antropología'
      },
      {
        id: 'd3-3',
        time: '2:30 PM',
        title: 'Lunch in Polanco',
        description: 'Head to the upscale Polanco district.',
        type: 'food',
        locationName: 'Polanco',
        tips: ['Pujol (Reservation needed)', 'El Bajío', 'Tacos Don Juan']
      },
      {
        id: 'd3-4',
        time: '4:30 PM',
        title: 'Explore Polanco',
        description: 'Walk Masaryk Avenue and Parque Lincoln.',
        type: 'sight',
        locationName: 'Avenida Presidente Masaryk'
      }
    ]
  },
  {
    id: 'day4',
    date: 'Dec 10 (Tue)',
    title: 'Coyoacán & Departure',
    summary: 'A colorful morning in the artistic south before heading home.',
    highlights: ['Frida Kahlo Museum', 'Coyoacán Market'],
    items: [
      {
        id: 'd4-1',
        time: '8:30 AM',
        title: 'Travel to Coyoacán',
        description: 'Take an Uber (35-45 min) to the south of the city.',
        type: 'transport',
        locationName: 'Coyoacán'
      },
      {
        id: 'd4-2',
        time: '9:15 AM',
        title: 'Frida Kahlo Museum',
        description: 'Visit the Blue House. Tickets MUST be bought online in advance.',
        type: 'sight',
        locationName: 'Frida Kahlo Museum'
      },
      {
        id: 'd4-3',
        time: '10:30 AM',
        title: 'Coyoacán Market',
        description: 'Grab tostadas, hot chocolate, or churros.',
        type: 'food',
        locationName: 'Mercado de Coyoacán'
      },
      {
        id: 'd4-4',
        time: '11:30 AM',
        title: 'Return to Hotel',
        description: 'Head back to Hotel Nava to check out by 12:00 PM.',
        type: 'logistics',
        locationName: 'Hotel Nava'
      }
    ]
  }
];

export const SAFETY_TIPS = [
  "Avoid carrying visible phones in crowded Metro areas.",
  "Use Uber instead of street taxis (safer and tracks your ride).",
  "Drink bottled water only. No tap water.",
  "Avoid walking alone late at night in Centro Histórico.",
  "Be aware of pickpockets in busy tourist spots like Zócalo."
];

export const TRANSPORT_TIPS = [
  { mode: "Metro", cost: "6 pesos (~$0.45 CAD)", note: "Very fast, crowded at peak. Keep wallet secure." },
  { mode: "Metrobus", cost: "6 pesos", note: "Red buses, fixed lanes. Tap card required." },
  { mode: "Uber", cost: "Affordable", note: "Best option at night. Hotel to Zócalo ~$4 CAD." }
];