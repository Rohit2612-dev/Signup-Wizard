// Cascading State -> City -> College data used to demonstrate
// dependent-dropdown logic in Step 4 of the wizard.

export const LOCATIONS = {
  Maharashtra: {
    Pune: [
      'Fergusson College',
      'College of Engineering, Pune',
      'Symbiosis International University',
      'MIT World Peace University',
    ],
    Mumbai: [
      'St. Xavier’s College',
      'IIT Bombay',
      'NMIMS',
      'Sydenham College',
    ],
    Nagpur: [
      'VNIT Nagpur',
      'RTM Nagpur University',
      'G.H. Raisoni College',
    ],
  },
  Karnataka: {
    Bengaluru: [
      'IIM Bangalore',
      'Christ University',
      'RV College of Engineering',
      'St. Joseph’s College',
    ],
    Mysuru: [
      'University of Mysore',
      'JSS Science and Technology University',
    ],
  },
  Delhi: {
    'New Delhi': [
      'Delhi University',
      'IIT Delhi',
      'Jawaharlal Nehru University',
      'Lady Shri Ram College',
    ],
  },
  'Tamil Nadu': {
    Chennai: [
      'IIT Madras',
      'Anna University',
      'Loyola College',
    ],
    Coimbatore: [
      'PSG College of Technology',
      'Amrita Vishwa Vidyapeetham',
    ],
  },
  'West Bengal': {
    Kolkata: [
      'Jadavpur University',
      'Presidency University',
      'St. Xavier’s College, Kolkata',
    ],
  },
}

export const STATES = Object.keys(LOCATIONS)

export const citiesFor = (state) => (state && LOCATIONS[state] ? Object.keys(LOCATIONS[state]) : [])
export const collegesFor = (state, city) =>
  state && city && LOCATIONS[state] && LOCATIONS[state][city] ? LOCATIONS[state][city] : []
