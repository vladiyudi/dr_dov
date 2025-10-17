export const SITE_CONFIG = {
  name: 'Dr. Dov Ber Dental Clinic',
  doctor: 'Dr. Dov Ber',
  description: 'Modern dental care with cutting-edge technology in Ramat Gan, Israel',
  url: 'https://drdovber.com', // Replace with actual URL
  location: {
    city: 'Ramat Gan',
    country: 'Israel',
    address: '', // Add actual address
  },
  contact: {
    phone: '+972-XX-XXX-XXXX', // Replace with actual phone
    email: 'info@drdovber.com', // Replace with actual email
  },
  social: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },
  hours: {
    sunday: '9:00 - 18:00',
    monday: '9:00 - 18:00',
    tuesday: '9:00 - 18:00',
    wednesday: '9:00 - 18:00',
    thursday: '9:00 - 18:00',
    friday: 'Closed',
    saturday: 'Closed',
  },
} as const;
