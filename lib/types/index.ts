export interface Testimonial {
  id: string;
  name: string;
  text: string;
  image?: string;
  rating: number;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  image?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  image?: string;
  content: string;
  locale: string;
}

export interface AppointmentFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  reason: string;
}

export interface Credential {
  id: string;
  title: string;
  institution: string;
  year: string;
  image?: string;
  description?: string;
}
