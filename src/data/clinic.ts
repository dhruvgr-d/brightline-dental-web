import type { Clinic } from '../types/clinic.ts'

export const clinic = {
  name: 'Brightline Dental',
  wordmarkLead: 'Brightline',
  wordmarkTrail: 'Dental',
  tagline: 'Healthy smiles, gentle care',
  address: '88, BELM layout',
  phoneDisplay: '+91 8762208608',
  phoneHref: 'tel:+918762208608',
  hours: [
    { days: 'Mon–Fri', time: '9:00–18:00' },
    { days: 'Sat', time: '9:00–14:00' },
    { days: 'Sun', time: 'Closed' },
  ],
  hero: {
    headlineLead: 'Healthy smiles,',
    headlineAccent: 'gentle care',
    supporting:
      'Gentle dental care for you and your family, from routine check-ups to fillings and crowns.',
    ctaLabel: 'Book an Appointment',
    badges: [
      { label: 'Gentle care' },
      { label: 'Family friendly' },
      { label: 'Comfortable visits' },
    ],
  },
  servicesHeading: 'Our Dental Services',
  servicesIntro: 'Care to keep your smile healthy, comfortable, and bright.',
  services: [
    {
      name: 'General Check-ups',
      description: 'Regular exams to check your teeth and gums and spot concerns early.',
      icon: 'checkup',
    },
    {
      name: 'Teeth Cleaning',
      description: 'Professional cleaning to remove plaque and help keep your gums healthy.',
      icon: 'cleaning',
    },
    {
      name: 'Teeth Whitening',
      description: 'A careful whitening treatment to brighten your smile.',
      icon: 'whitening',
    },
    {
      name: 'Fillings and Crowns',
      description: 'Repair damaged teeth and restore their strength and shape.',
      icon: 'filling',
    },
    {
      name: "Children's Dentistry",
      description: 'Gentle visits for children, from first check-ups onward.',
      icon: 'child',
    },
  ],
  about: {
    heading: 'About Brightline Dental',
    body: 'Brightline Dental is a local clinic at 88, BELM layout. We offer gentle care for everyday visits, including check-ups, cleaning, whitening, fillings, crowns, and children’s dentistry.',
    points: [
      { label: 'Gentle, patient care' },
      { label: 'Care for children' },
      { label: 'Clear, simple advice' },
    ],
  },
  contact: {
    heading: 'Contact Us',
    intro:
      'We are here to help. Get in touch to book an appointment, ask a question, or learn more about our services.',
    formHeading: 'Send Us a Message',
    formIntro: 'Fill in the form below and our team will get back to you soon.',
    infoHeading: 'Clinic Information',
  },
  links: [
    { label: 'Home', to: '/' },
    { label: 'Contact Us', to: '/contact' },
  ],
} as const satisfies Clinic
